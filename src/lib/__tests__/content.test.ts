import { describe, expect, it } from "vitest";
import {
  classifyProject,
  getAdjacentBlogs,
  getAdjacentProjects,
  getBlogCategories,
  getBlogPostBySlug,
  getBlogPosts,
  getDocs,
  getExtras,
  getFeaturedProjects,
  getHostLabel,
  getProjectById,
  getProjectCategories,
  getProjects,
  getSocialLinks,
  getTimeline,
  selectFeaturedProjects,
  sortTimeline,
  type ExperienceItem,
  type ProjectItem,
} from "../content";

describe("classifyProject", () => {
  it("uses explicit category when provided in JSON", () => {
    expect(
      classifyProject({
        id: 99,
        title: "Custom",
        description: "Anything",
        tags: [],
        category: "Tools & Systems",
      }),
    ).toBe("Tools & Systems");
  });

  it("infers AI & Agents from tags or keywords", () => {
    expect(
      classifyProject({
        id: 14,
        title: "RAG-based PDF Answering System",
        description: "Document Q&A",
        tags: [{ name: "LangChain" }, { name: "OpenAI" }],
      }),
    ).toBe("AI & Agents");
  });

  it("infers Tools & Systems for bots/utilities/generators", () => {
    expect(
      classifyProject({
        id: 10,
        title: "Certificate Auto-Generator",
        description: "Batch PDF tool",
        tags: [{ name: "Python" }, { name: "ReportLab" }],
      }),
    ).toBe("Tools & Systems");
  });

  it("keeps matchmaking full-stack apps in Full-Stack", () => {
    expect(
      classifyProject({
        id: 4,
        title: "Intelligent Matchmaking System",
        description: "Full-stack portal",
        tags: [{ name: "FastAPI" }, { name: "React" }, { name: "Machine Learning" }],
      }),
    ).toBe("Full-Stack");
  });
});

describe("sortTimeline", () => {
  it("places active Present roles first, then descending year", () => {
    const items: ExperienceItem[] = [
      { id: 6, year: "2023", role: "AWS Intern", company: "A", description: "" },
      { id: 2, year: "2025 – Present", role: "Organiser", company: "B", description: "" },
      { id: 1, year: "2025", role: "PD Intern", company: "C", description: "" },
      { id: 5, year: "2024 – 2025", role: "Tech Lead", company: "D", description: "" },
    ];
    expect(sortTimeline(items).map((i) => i.id)).toEqual([2, 1, 5, 6]);
  });
});

describe("selectFeaturedProjects", () => {
  const sample = (id: number, featured?: boolean): ProjectItem => ({
    id,
    slug: String(id),
    displayIndex: String(id).padStart(2, "0"),
    title: `P${id}`,
    description: "",
    tags: [],
    category: "AI & Agents",
    featured: Boolean(featured),
    github: "",
    demo: "",
    gradient: "",
    image: "",
  });

  it("prefers projects explicitly marked featured in JSON", () => {
    const list = [sample(1), sample(2, true), sample(3), sample(4, true)];
    expect(selectFeaturedProjects(list, 2).map((p) => p.id)).toEqual([2, 4]);
  });

  it("pads up to limit from remaining projects when fewer are marked featured", () => {
    const list = [sample(10), sample(20, true), sample(30), sample(40)];
    expect(selectFeaturedProjects(list, 3).map((p) => p.id)).toEqual([20, 10, 30]);
  });

  it("prioritizes preferred flagship IDs before unranked projects", () => {
    const list = [sample(10), sample(2, true), sample(30), sample(4)];
    expect(selectFeaturedProjects(list, 3).map((p) => p.id)).toEqual([2, 4, 10]);
  });
});

describe("workspace data integration", () => {
  it("loads projects and builds unique slugs + non-empty categories", () => {
    const projects = getProjects();
    expect(projects.length).toBeGreaterThan(0);
    const slugs = new Set(projects.map((p) => p.slug));
    expect(slugs.size).toBe(projects.length);
    const cats = getProjectCategories(projects);
    expect(cats[0]).toEqual({ category: "All", count: projects.length });
  });

  it("returns up to 6 featured projects", () => {
    const featured = getFeaturedProjects(6);
    expect(featured.length).toBeLessThanOrEqual(6);
    expect(featured.length).toBeGreaterThan(0);
  });

  it("wraps adjacent projects cleanly", () => {
    const projects = getProjects();
    const first = projects[0];
    const last = projects[projects.length - 1];
    const adj = getAdjacentProjects(first.slug);
    expect(adj?.prev.slug).toBe(last.slug);
    expect(adj?.next.slug).toBe(projects[1].slug);
    expect(getProjectById("does-not-exist")).toBeUndefined();
  });

  it("sorts timeline dynamically and extracts host labels safely", () => {
    expect(getTimeline().length).toBeGreaterThan(0);
    expect(getHostLabel("https://github.com/VinaySiddha/MLSCSVEC")).toBe("github.com");
    expect(getHostLabel("")).toBeNull();
    expect(getHostLabel("not-a-url")).toBeNull();
  });

  it("filters empty social links cleanly", () => {
    const links = getSocialLinks({
      name: "Test",
      title: "Engineer",
      greeting: "Hi",
      description: "",
      highlights: [],
      availability: { status: "Open", isActive: true },
      social: {
        github: "https://github.com/test",
        linkedin: "",
        twitter: "https://x.com/test",
        email: "test@example.com",
        resume: "",
      },
    });
    expect(links.map((l) => l.label)).toEqual(["GitHub", "X / Twitter"]);
  });

  it("loads blogs, docs, whyChooseMe, process, and FAQs cleanly", () => {
    const posts = getBlogPosts();
    expect(posts.length).toBeGreaterThan(0);
    expect(getBlogPostBySlug(posts[0].slug)?.title).toBe(posts[0].title);
    expect(getBlogCategories(posts)[0]).toEqual({
      category: "All",
      count: posts.length,
    });
    const adj = getAdjacentBlogs(posts[0].slug);
    expect(adj?.prev.slug).toBe(posts[posts.length - 1].slug);
    expect(getDocs().length).toBeGreaterThan(0);
    const extras = getExtras();
    expect(extras.whyChooseMe.length).toBeGreaterThan(0);
    expect(extras.process.length).toBeGreaterThan(0);
    expect(extras.faqs.length).toBeGreaterThan(0);
  });
});
