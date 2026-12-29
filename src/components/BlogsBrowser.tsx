"use client";

import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import type { BlogPost } from "@/lib/content";

interface BlogsBrowserProps {
  posts: BlogPost[];
  categories: { category: string; count: number }[];
}

export function BlogsBrowser({ posts, categories }: BlogsBrowserProps) {
  const [selected, setSelected] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const catOk = selected === "All" || post.category === selected;
      if (!catOk) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
      );
    });
  }, [posts, selected, query]);

  return (
    <div>
      {/* Search + category filter rail */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-hairline py-4">
        <div
          role="tablist"
          aria-label="Filter blog categories"
          className="flex flex-wrap gap-1.5"
        >
          {categories.map(({ category, count }) => {
            const active = selected === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelected(category)}
                className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                  active
                    ? "border-ink bg-ink text-bg"
                    : "border-hairline bg-transparent text-ink-muted hover:border-ink/50 hover:text-ink"
                }`}
              >
                <span>{category}</span>
                <span className="opacity-60">{count}</span>
              </button>
            );
          })}
        </div>

        <label className="flex w-full items-center gap-2 border border-hairline bg-surface/60 px-3 py-2 sm:w-64">
          <Search className="h-3.5 w-3.5 text-ink-muted" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter articles..."
            className="w-full bg-transparent text-xs text-ink placeholder:text-ink-muted focus:outline-none"
          />
        </label>
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-sm text-ink-muted">
          No posts match &ldquo;{query}&rdquo;.
        </p>
      ) : (
        <div className="divide-y divide-hairline border-y border-hairline">
          {filtered.map((post) => (
            <Link
              key={post.slug}
              href={`/blogs/${post.slug}`}
              className="group grid grid-cols-1 gap-4 py-8 transition-colors hover:bg-surface/60 sm:px-4 md:grid-cols-12 md:items-center"
            >
              <div className="text-xs text-ink-muted md:col-span-3">
                <span>{post.date}</span>
                <span className="mt-1 block">{post.readTime}</span>
              </div>

              <div className="md:col-span-7">
                <span className="text-xs text-accent">
                  {post.category}
                </span>
                <h2 className="mt-1.5 text-2xl font-medium tracking-[-0.025em] text-ink transition-colors group-hover:text-accent">
                  {post.title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted">
                  {post.excerpt}
                </p>
              </div>

              <div className="flex md:col-span-2 md:justify-end">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-ink group-hover:text-accent">
                  Read
                  <ArrowRight
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
