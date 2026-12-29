"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import type { ProjectCategory, ProjectItem } from "@/lib/content";
import { ProjectArtwork } from "./ProjectArtwork";
import { useUI } from "./ThemeProvider";

interface HorizontalGalleryProps {
  projects: ProjectItem[];
  categories: { category: ProjectCategory | "All"; count: number }[];
}

export function HorizontalGallery({
  projects,
  categories,
}: HorizontalGalleryProps) {
  const { openProject } = useUI();
  const [selectedCat, setSelectedCat] = useState<ProjectCategory | "All">("All");
  const trackWrapperRef = useRef<HTMLDivElement | null>(null);

  const filtered = useMemo(() => {
    if (selectedCat === "All") return projects;
    return projects.filter((p) => p.category === selectedCat);
  }, [selectedCat, projects]);

  const { scrollYProgress } = useScroll({
    target: trackWrapperRef,
    offset: ["start start", "end end"],
  });

  const maxShiftPct = Math.max(0, (filtered.length - 2.3) * 14.5);
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", `-${Math.min(maxShiftPct, 78)}%`],
  );
  const rulerScaleX = scrollYProgress;
  const scrollHeightVh = Math.max(180, Math.min(filtered.length * 42, 460));

  return (
    <section
      id="work"
      ref={trackWrapperRef}
      style={{ height: `${scrollHeightVh}vh` }}
      className="relative border-b border-hairline"
    >
      <div className="sticky top-0 flex h-screen flex-col justify-between overflow-hidden pb-10 pt-16 md:pt-20">
        <div className="swiss-container flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-[clamp(2.2rem,5vw,4rem)] font-medium leading-[0.96] tracking-[-0.04em] text-ink">
              Selected{" "}
              <span className="font-serif font-normal italic">projects</span>
            </h2>
            <p className="mt-2 text-sm text-ink-muted">
              Scroll to browse sideways. Click any card for details.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap gap-1.5"
          >
            {categories.map(({ category, count }) => {
              const active = selectedCat === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setSelectedCat(category)}
                  className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                    active
                      ? "border-ink bg-ink text-bg"
                      : "border-hairline bg-bg text-ink-muted hover:border-ink/50 hover:text-ink"
                  }`}
                >
                  <span>{category}</span>
                  <span className="opacity-60">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative my-auto flex w-full items-center overflow-hidden py-4">
          <motion.div
            style={{ x }}
            className="flex gap-6 pl-[max(1.25rem,calc((100vw-1380px)/2+2.75rem))] pr-24 will-change-transform md:gap-8"
          >
            {filtered.map((project, idx) => {
              const offsetClass =
                idx % 3 === 1
                  ? "md:translate-y-5"
                  : idx % 3 === 2
                    ? "md:-translate-y-3"
                    : "";
              return (
                <button
                  key={project.slug}
                  type="button"
                  onClick={() => openProject(project.slug)}
                  className={`group relative flex h-[54vh] min-h-[360px] max-h-[490px] w-[80vw] shrink-0 flex-col justify-between overflow-hidden border border-hairline bg-bg text-left transition-colors duration-300 hover:border-accent sm:w-[370px] md:w-[410px] cursor-pointer ${offsetClass}`}
                >
                  <div className="relative h-[60%] w-full overflow-hidden border-b border-hairline">
                    <ProjectArtwork project={project} />
                    <span className="pointer-events-none absolute left-3.5 top-3.5 border border-hairline bg-bg/90 px-2.5 py-0.5 text-[11px] text-ink backdrop-blur-sm">
                      {project.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="line-clamp-1 text-xl font-medium tracking-[-0.025em] text-ink transition-colors group-hover:text-accent">
                        {project.title}
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-muted">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-hairline pt-3">
                      <span className="truncate text-xs text-ink-muted">
                        {project.tags
                          .slice(0, 3)
                          .map((t) => t.name)
                          .join(", ")}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-ink group-hover:text-accent">
                        Details
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </motion.div>
        </div>

        <div className="swiss-container">
          <div className="relative h-px w-full bg-hairline">
            <motion.div
              style={{ scaleX: rulerScaleX, transformOrigin: "0% 50%" }}
              className="absolute inset-x-0 top-0 h-[2px] bg-accent"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
