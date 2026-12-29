"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { ExperienceItem } from "@/lib/content";
import { EDITORIAL_EASE } from "./Reveal";

export function TimelineScrubber({ timeline }: { timeline: ExperienceItem[] }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = timeline[activeIdx] ?? timeline[0];

  if (!current) return null;

  return (
    <section id="experience" className="border-b border-hairline py-20 md:py-28">
      <div className="swiss-container">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-6">
          <h2 className="text-[clamp(2.2rem,5vw,4rem)] font-medium leading-[0.98] tracking-[-0.04em] text-ink">
            Experience
          </h2>
          <p className="text-sm text-ink-muted">
            Click a role along the timeline to read more.
          </p>
        </div>

        <div className="relative mt-10 overflow-x-auto pb-4">
          <div className="relative min-w-[640px]">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-[22px] h-px bg-hairline"
            />
            <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
              {timeline.map((item, idx) => {
                const active = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className="group relative flex flex-col items-start text-left cursor-pointer"
                  >
                    <span className="relative flex h-11 items-center">
                      <span
                        className={`block transition-all duration-250 ${
                          active
                            ? "h-3.5 w-3.5 rounded-full bg-accent"
                            : "h-2.5 w-2.5 rounded-full border border-ink-muted bg-bg group-hover:border-accent"
                        }`}
                      />
                    </span>
                    <span
                      className={`mt-2 text-xs transition-colors ${
                        active ? "font-medium text-accent" : "text-ink-muted group-hover:text-ink"
                      }`}
                    >
                      {item.year.replace(/ – .*/, "")}
                    </span>
                    <span
                      className={`mt-1 line-clamp-2 text-[11px] leading-snug transition-colors ${
                        active ? "font-medium text-ink" : "text-ink-muted/80"
                      }`}
                    >
                      {item.role}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-8 border border-hairline bg-surface/50">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
              className="grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="flex items-end border-b border-hairline p-8 lg:col-span-4 lg:border-b-0 lg:border-r lg:p-10">
                <p className="font-serif text-[clamp(2.8rem,5vw,4.5rem)] italic leading-none text-accent">
                  {current.year}
                </p>
              </div>

              <div className="flex flex-col justify-between p-8 lg:col-span-8 lg:p-10">
                <div>
                  <h3 className="text-2xl font-medium tracking-[-0.025em] text-ink sm:text-3xl">
                    {current.role}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-muted">
                    {current.company}
                  </p>
                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-ink-muted">
                    {current.description}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-hairline pt-4 text-xs text-ink-muted">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIdx((i) => (i - 1 + timeline.length) % timeline.length)
                    }
                    className="transition-colors hover:text-accent cursor-pointer"
                  >
                    ← Previous
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIdx((i) => (i + 1) % timeline.length)}
                    className="transition-colors hover:text-accent cursor-pointer"
                  >
                    Next →
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
