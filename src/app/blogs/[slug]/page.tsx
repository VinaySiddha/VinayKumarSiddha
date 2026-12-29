import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import {
  getAdjacentBlogs,
  getBlogPostBySlug,
  getBlogPosts,
} from "@/lib/content";

export function generateStaticParams() {
  return getBlogPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Post not found" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const adjacent = getAdjacentBlogs(post.slug);

  return (
    <article className="pb-24 pt-20 md:pt-28">
      <div className="swiss-container max-w-3xl">
        <Reveal>
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All posts</span>
          </Link>

          <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-hairline pt-6 text-xs text-ink-muted">
            <span className="text-accent">{post.category}</span>
            <span>·</span>
            <span>{post.date}</span>
            <span>·</span>
            <span>{post.readTime}</span>
          </div>

          <h1 className="mt-4 text-[clamp(2rem,4.6vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.03em] text-ink">
            {post.title}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-ink-muted">
            {post.excerpt}
          </p>
        </Reveal>

        <div className="mt-12 space-y-10 border-t border-hairline pt-10">
          {post.sections.map((section, idx) => (
            <Reveal key={section.heading} delay={idx * 0.04}>
              <section>
                <h2 className="text-2xl font-medium tracking-[-0.02em] text-ink">
                  {section.heading}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-ink-muted">
                  {section.body}
                </p>
              </section>
            </Reveal>
          ))}
        </div>

        {adjacent && (
          <nav
            aria-label="Adjacent posts"
            className="mt-20 grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2"
          >
            <Link
              href={`/blogs/${adjacent.prev.slug}`}
              className="group flex flex-col bg-bg p-6 transition-colors hover:bg-surface"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Previous
              </span>
              <span className="mt-2 text-base font-medium text-ink group-hover:text-accent">
                {adjacent.prev.title}
              </span>
            </Link>

            <Link
              href={`/blogs/${adjacent.next.slug}`}
              className="group flex flex-col items-end bg-bg p-6 text-right transition-colors hover:bg-surface"
            >
              <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                Next
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              <span className="mt-2 text-base font-medium text-ink group-hover:text-accent">
                {adjacent.next.title}
              </span>
            </Link>
          </nav>
        )}
      </div>
    </article>
  );
}
