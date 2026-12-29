import type { MetadataRoute } from "next";
import { getBlogPosts } from "@/lib/content";

export const dynamic = "force-static";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://vinaysiddha.dev";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getBlogPosts().map((post) => ({
    url: `${SITE_URL}/blogs/${post.slug}/`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    { url: `${SITE_URL}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/blogs/`, changeFrequency: "weekly", priority: 0.8 },
    ...posts,
  ];
}
