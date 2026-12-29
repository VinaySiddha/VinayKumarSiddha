import rawAbout from "@data/about.json";
import rawBlogs from "@data/blogs.json";
import rawDocs from "@data/docs.json";
import rawExperience from "@data/experience.json";
import rawExtras from "@data/extras.json";
import rawProjects from "@data/projects.json";
import rawSkills from "@data/skills.json";

export type ProjectCategory = "AI & Agents" | "Full-Stack" | "Tools & Systems";

export interface AboutData {
  name: string;
  title: string;
  greeting?: string;
  description: string;
  highlights: string[];
  availability: {
    status: string;
    isActive: boolean;
  };
  social: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    email?: string;
    resume?: string;
  };
}

export interface ExperienceItem {
  id: number;
  year: string;
  role: string;
  company: string;
  description: string;
  color?: string;
  icon?: string;
  pathPosition?: number;
  side?: string;
}

export interface SkillItem {
  name: string;
  icon?: string;
  color?: string;
}

export interface SkillCategory {
  category: string;
  icon?: string;
  color?: string;
  skills: SkillItem[];
}

export interface ProjectTag {
  name: string;
  icon?: string;
  color?: string;
}

export interface RawProject {
  id: number | string;
  title: string;
  description: string;
  tags: ProjectTag[];
  category?: string;
  featured?: boolean;
  github?: string;
  demo?: string;
  gradient?: string;
  image?: string;
}

export interface ProjectItem {
  id: number | string;
  slug: string;
  displayIndex: string;
  title: string;
  description: string;
  tags: ProjectTag[];
  category: ProjectCategory;
  featured: boolean;
  github: string;
  demo: string;
  gradient: string;
  image: string;
}

export interface SocialLink {
  label: string;
  href: string;
  key: "github" | "linkedin" | "twitter" | "resume";
}

const VALID_CATEGORIES: ProjectCategory[] = [
  "AI & Agents",
  "Full-Stack",
  "Tools & Systems",
];

const PREFERRED_FEATURED_IDS = ["14", "12", "13", "2", "1", "4"];

export function classifyProject(raw: RawProject): ProjectCategory {
  if (raw.category && VALID_CATEGORIES.includes(raw.category as ProjectCategory)) {
    return raw.category as ProjectCategory;
  }

  const text = [
    raw.title,
    raw.description,
    ...(Array.isArray(raw.tags) ? raw.tags.map((t) => t.name) : []),
  ]
    .join(" ")
    .toLowerCase();

  if (
    /\b(rag|agent|multi-agent|crewai|langchain|openai|gemini|llm|gen-ai|genai|embedding|vectordb|vector db|recommender)\b/.test(
      text,
    )
  ) {
    return "AI & Agents";
  }

  if (
    /\b(bot|whatsapp|baileys|auto-generator|reportlab|previewtool|fontpreview|cli|utility|script|automation)\b/.test(
      text,
    )
  ) {
    return "Tools & Systems";
  }

  return "Full-Stack";
}

function parseMaxYear(yearLabel: string): number {
  const matches = yearLabel.match(/\b(19|20)\d{2}\b/g);
  if (!matches || matches.length === 0) return 0;
  return Math.max(...matches.map(Number));
}

function parseStartYear(yearLabel: string): number {
  const matches = yearLabel.match(/\b(19|20)\d{2}\b/g);
  if (!matches || matches.length === 0) return 0;
  return Math.min(...matches.map(Number));
}

export function sortTimeline(items: ExperienceItem[]): ExperienceItem[] {
  return [...items].sort((a, b) => {
    const aPresent = /present|current/i.test(a.year);
    const bPresent = /present|current/i.test(b.year);
    if (aPresent !== bPresent) return aPresent ? -1 : 1;

    const maxDiff = parseMaxYear(b.year) - parseMaxYear(a.year);
    if (maxDiff !== 0) return maxDiff;

    const startDiff = parseStartYear(b.year) - parseStartYear(a.year);
    if (startDiff !== 0) return startDiff;

    return a.id - b.id;
  });
}

export function selectFeaturedProjects(
  projects: ProjectItem[],
  limit = 6,
): ProjectItem[] {
  const explicit = projects.filter((p) => p.featured);
  if (explicit.length >= limit) {
    return explicit.slice(0, limit);
  }

  const picked: ProjectItem[] = [...explicit];
  const seen = new Set(picked.map((p) => p.slug));

  for (const preferredId of PREFERRED_FEATURED_IDS) {
    if (picked.length >= limit) break;
    const match = projects.find(
      (p) => p.slug === preferredId && !seen.has(p.slug),
    );
    if (match) {
      picked.push(match);
      seen.add(match.slug);
    }
  }

  for (const project of projects) {
    if (picked.length >= limit) break;
    if (!seen.has(project.slug)) {
      picked.push(project);
      seen.add(project.slug);
    }
  }

  return picked;
}

export function getHostLabel(url: string): string | null {
  if (!url || !url.trim()) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

export function getAbout(): AboutData {
  return rawAbout as AboutData;
}

export function getSocialLinks(about: AboutData): SocialLink[] {
  const entries: { key: SocialLink["key"]; label: string; href?: string }[] = [
    { key: "github", label: "GitHub", href: about.social?.github },
    { key: "linkedin", label: "LinkedIn", href: about.social?.linkedin },
    { key: "twitter", label: "X / Twitter", href: about.social?.twitter },
    { key: "resume", label: "Resume", href: about.social?.resume },
  ];

  return entries
    .filter((e): e is { key: SocialLink["key"]; label: string; href: string } =>
      Boolean(e.href && e.href.trim()),
    )
    .map((e) => ({ key: e.key, label: e.label, href: e.href.trim() }));
}

export function getTimeline(): ExperienceItem[] {
  const data = rawExperience as { timeline?: ExperienceItem[] };
  return sortTimeline(data.timeline ?? []);
}

export function getSkillCategories(): SkillCategory[] {
  const data = rawSkills as { categories?: SkillCategory[] };
  return data.categories ?? [];
}

export function getProjects(): ProjectItem[] {
  const data = rawProjects as { projects?: RawProject[] };
  const list = data.projects ?? [];
  return list.map((raw, idx) => {
    const slug = String(raw.id);
    return {
      id: raw.id,
      slug,
      displayIndex: String(idx + 1).padStart(2, "0"),
      title: raw.title,
      description: raw.description,
      tags: Array.isArray(raw.tags) ? raw.tags : [],
      category: classifyProject(raw),
      featured: Boolean(raw.featured),
      github: raw.github?.trim() ?? "",
      demo: raw.demo?.trim() ?? "",
      gradient: raw.gradient?.trim() ?? "",
      image: raw.image?.trim() ?? "",
    };
  });
}

export function getProjectCategories(
  projects: ProjectItem[] = getProjects(),
): { category: ProjectCategory | "All"; count: number }[] {
  const counts = new Map<ProjectCategory, number>();
  for (const project of projects) {
    counts.set(project.category, (counts.get(project.category) ?? 0) + 1);
  }

  const active = VALID_CATEGORIES.filter(
    (cat) => (counts.get(cat) ?? 0) > 0,
  ).map((cat) => ({
    category: cat as ProjectCategory | "All",
    count: counts.get(cat) ?? 0,
  }));

  return [{ category: "All", count: projects.length }, ...active];
}

export function getFeaturedProjects(limit = 6): ProjectItem[] {
  return selectFeaturedProjects(getProjects(), limit);
}

export function getProjectById(id: string): ProjectItem | undefined {
  return getProjects().find((p) => p.slug === id);
}

export function getAdjacentProjects(
  id: string,
): { prev: ProjectItem; next: ProjectItem } | null {
  const projects = getProjects();
  if (projects.length === 0) return null;
  const idx = projects.findIndex((p) => p.slug === id);
  if (idx === -1) return null;
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  return { prev, next };
}

export interface BlogSection {
  heading: string;
  body: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  featured: boolean;
  sections: BlogSection[];
}

export interface DocEntry {
  id: string;
  title: string;
  category: string;
  summary: string;
  items: string[];
}

export interface WhyChooseItem {
  index: string;
  title: string;
  summary: string;
}

export interface ProcessStep {
  step: string;
  phase: string;
  detail: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ExtrasData {
  whyChooseMe: WhyChooseItem[];
  process: ProcessStep[];
  faqs: FaqItem[];
}

export function getBlogPosts(): BlogPost[] {
  const data = rawBlogs as { posts?: BlogPost[] };
  return [...(data.posts ?? [])].sort((a, b) =>
    b.date.localeCompare(a.date),
  );
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return getBlogPosts().find((p) => p.slug === slug);
}

export function getBlogCategories(
  posts: BlogPost[] = getBlogPosts(),
): { category: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const post of posts) {
    counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
  }
  return [
    { category: "All", count: posts.length },
    ...Array.from(counts.entries()).map(([category, count]) => ({
      category,
      count,
    })),
  ];
}

export function getAdjacentBlogs(
  slug: string,
): { prev: BlogPost; next: BlogPost } | null {
  const posts = getBlogPosts();
  if (posts.length === 0) return null;
  const idx = posts.findIndex((p) => p.slug === slug);
  if (idx === -1) return null;
  const prev = posts[(idx - 1 + posts.length) % posts.length];
  const next = posts[(idx + 1) % posts.length];
  return { prev, next };
}

export function getDocs(): DocEntry[] {
  const data = rawDocs as { docs?: DocEntry[] };
  return data.docs ?? [];
}

export function getExtras(): ExtrasData {
  const data = rawExtras as Partial<ExtrasData>;
  return {
    whyChooseMe: data.whyChooseMe ?? [],
    process: data.process ?? [],
    faqs: data.faqs ?? [],
  };
}
