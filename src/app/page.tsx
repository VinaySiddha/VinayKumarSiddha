import { MonographPortfolio } from "@/components/MonographPortfolio";
import {
  getAbout,
  getBlogPosts,
  getDocs,
  getExtras,
  getProjectCategories,
  getProjects,
  getSkillCategories,
  getSocialLinks,
  getTimeline,
} from "@/lib/content";

export default function HomePage() {
  const about = getAbout();
  const projects = getProjects();
  const categories = getProjectCategories(projects);
  const timeline = getTimeline();
  const skills = getSkillCategories();
  const socialLinks = getSocialLinks(about);
  const extras = getExtras();
  const docs = getDocs();
  const posts = getBlogPosts();

  return (
    <MonographPortfolio
      about={about}
      projects={projects}
      categories={categories}
      timeline={timeline}
      skills={skills}
      socialLinks={socialLinks}
      extras={extras}
      docs={docs}
      posts={posts}
    />
  );
}
