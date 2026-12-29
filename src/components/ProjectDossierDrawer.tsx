"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from "lucide-react";
import { useEffect } from "react";
import type { ProjectItem } from "@/lib/content";
import { ProjectArtwork } from "./ProjectArtwork";
import { EDITORIAL_EASE } from "./Reveal";
import { useUI } from "./ThemeProvider";

function getHost(url: string): string | null {
  if (!url) return null;
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}

export function ProjectDossierDrawer({
  projects,
}: {
  projects: ProjectItem[];
}) {
  const { activeProjectSlug, openProject, closeProject } = useUI();
  const idx = activeProjectSlug
    ? projects.findIndex((p) => p.slug === activeProjectSlug)
    : -1;
  const project = idx >= 0 ? projects[idx] : null;

  const prev =
    idx >= 0 ? projects[(idx - 1 + projects.length) % projects.length] : null;
  const next = idx >= 0 ? projects[(idx + 1) % projects.length] : null;

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeProject();
      if (e.key === "ArrowLeft" && prev) openProject(prev.slug);
      if (e.key === "ArrowRight" && next) openProject(next.slug);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [project, prev, next, closeProject, openProject]);

  const repoHost = project ? getHost(project.github) : null;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
          onClick={closeProject}
          className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
        >
          <motion.aside
            key={project.slug}
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-2xl flex-col border-l border-hairline bg-bg shadow-2xl"
          >
            <div className="flex h-14 shrink-0 items-center justify-between border-b border-hairline px-6 sm:px-8">
              <span className="text-xs font-medium text-ink-muted">
                {project.category}
              </span>
              <button
                type="button"
                onClick={closeProject}
                aria-label="Close project details"
                className="inline-flex h-8 w-8 items-center justify-center border border-hairline bg-surface text-ink transition-colors hover:border-ink cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-8 sm:px-8 sm:py-10">
              <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-medium leading-[1.06] tracking-[-0.03em] text-ink">
                {project.title}
              </h2>

              <div className="group relative mt-7 aspect-[16/9] overflow-hidden border border-hairline">
                <ProjectArtwork project={project} />
              </div>

              <div className="mt-8 border-t border-hairline pt-6">
                <p className="text-xs font-medium text-ink-muted">About</p>
                <p className="mt-3 text-base leading-relaxed text-ink">
                  {project.description}
                </p>
              </div>

              <dl className="mt-8 divide-y divide-hairline border-y border-hairline text-sm">
                <div className="grid grid-cols-3 gap-4 py-4">
                  <dt className="text-xs text-ink-muted">Category</dt>
                  <dd className="col-span-2 text-ink">{project.category}</dd>
                </div>
                {repoHost && (
                  <div className="grid grid-cols-3 gap-4 py-4">
                    <dt className="text-xs text-ink-muted">Code</dt>
                    <dd className="col-span-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-ink underline decoration-hairline underline-offset-4 hover:decoration-accent"
                      >
                        {repoHost}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                )}
                <div className="grid grid-cols-3 gap-4 py-4">
                  <dt className="text-xs text-ink-muted">Stack</dt>
                  <dd className="col-span-2 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag.name}
                        className="border border-hairline bg-surface px-2.5 py-1 text-xs text-ink"
                      >
                        {tag.name}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              {(project.demo || project.github) && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-ink px-6 py-3 text-sm font-medium text-bg transition-colors hover:bg-accent"
                    >
                      <span>Live site</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-hairline bg-surface px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>

            {prev && next && (
              <div className="grid shrink-0 grid-cols-2 divide-x divide-hairline border-t border-hairline bg-surface/60">
                <button
                  type="button"
                  onClick={() => openProject(prev.slug)}
                  className="group flex flex-col items-start px-5 py-4 text-left transition-colors hover:bg-surface-2 cursor-pointer sm:px-6"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Previous
                  </span>
                  <span className="mt-1 line-clamp-1 text-sm font-medium text-ink">
                    {prev.title}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => openProject(next.slug)}
                  className="group flex flex-col items-end px-5 py-4 text-right transition-colors hover:bg-surface-2 cursor-pointer sm:px-6"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
                    Next
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="mt-1 line-clamp-1 text-sm font-medium text-ink">
                    {next.title}
                  </span>
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
