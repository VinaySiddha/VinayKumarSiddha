import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BlogsBrowser } from "@/components/BlogsBrowser";
import { Reveal } from "@/components/Reveal";
import { getBlogCategories, getBlogPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on RAG systems, multi-agent AI, FastAPI backends, and building web apps.",
};

export default function BlogsPage() {
  const posts = getBlogPosts();
  const categories = getBlogCategories(posts);

  return (
    <section className="pb-24 pt-20 md:pt-28">
      <div className="swiss-container">
        <Reveal>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back</span>
          </Link>

          <h1 className="mt-8 text-[clamp(2.8rem,6.5vw,5.2rem)] font-medium leading-[0.96] tracking-[-0.04em] text-ink">
            Blog
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
            Short write-ups from building RAG apps, backend APIs, and web
            projects.
          </p>
        </Reveal>

        <div className="mt-12">
          <BlogsBrowser posts={posts} categories={categories} />
        </div>
      </div>
    </section>
  );
}
