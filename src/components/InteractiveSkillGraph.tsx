"use client";

import { useState } from "react";
import type { SkillCategory } from "@/lib/content";

export function InteractiveSkillGraph({
  categories,
}: {
  categories: SkillCategory[];
}) {
  const [activeCat, setActiveCat] = useState<string>(
    categories[0]?.category ?? "",
  );
  const selected =
    categories.find((c) => c.category === activeCat) ?? categories[0];

  return (
    <section id="stack" className="border-b border-hairline py-20 md:py-28">
      <div className="swiss-container">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-6">
          <h2 className="text-[clamp(2.2rem,5vw,4rem)] font-medium leading-[0.98] tracking-[-0.04em] text-ink">
            Skills &amp;{" "}
            <span className="font-serif font-normal italic">tools</span>
          </h2>
          <p className="text-sm text-ink-muted">
            Hover or click a category to highlight related tools.
          </p>
        </div>

        <div className="relative mt-10 grid grid-cols-1 border border-hairline bg-surface/30 lg:grid-cols-12">
          <div className="divide-y divide-hairline border-b border-hairline lg:col-span-4 lg:border-b-0 lg:border-r">
            {categories.map((group) => {
              const active = group.category === activeCat;
              return (
                <button
                  key={group.category}
                  type="button"
                  onMouseEnter={() => setActiveCat(group.category)}
                  onClick={() => setActiveCat(group.category)}
                  className={`flex w-full items-center justify-between px-6 py-5 text-left transition-colors cursor-pointer ${
                    active ? "bg-ink text-bg" : "hover:bg-surface"
                  }`}
                >
                  <span className="text-base font-medium tracking-[-0.015em]">
                    {group.category}
                  </span>
                  <span
                    className={`text-xs ${
                      active ? "text-bg/75" : "text-ink-muted"
                    }`}
                  >
                    {group.skills.length}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative flex min-h-[320px] flex-col justify-center overflow-hidden p-8 lg:col-span-8 lg:p-12">
            <svg
              aria-hidden="true"
              viewBox="0 0 600 220"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full text-accent/25"
              fill="none"
            >
              {(selected?.skills ?? []).map((_, i, arr) => {
                const targetY = 36 + ((i + 0.5) / arr.length) * 148;
                return (
                  <path
                    key={i}
                    d={`M 0 110 C 160 110, 210 ${targetY}, 310 ${targetY}`}
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                );
              })}
            </svg>

            <div className="relative z-10 flex flex-wrap gap-2.5 lg:ml-[24%]">
              {categories
                .flatMap((c) =>
                  c.skills.map((s) => ({
                    name: s.name,
                    cat: c.category,
                    active: c.category === activeCat,
                  })),
                )
                .map((node, i) => (
                  <span
                    key={`${node.cat}-${node.name}-${i}`}
                    className={`border px-3.5 py-2 text-xs font-medium transition-all duration-250 ${
                      node.active
                        ? "border-accent bg-bg text-ink shadow-sm opacity-100"
                        : "border-hairline bg-bg/40 text-ink-muted opacity-30"
                    }`}
                  >
                    {node.name}
                  </span>
                ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
