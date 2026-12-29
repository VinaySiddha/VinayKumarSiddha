"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, BookOpen, Plus } from "lucide-react";
import { useState } from "react";
import type { BlogPost, DocEntry, ExtrasData } from "@/lib/content";
import { EDITORIAL_EASE, Reveal } from "./Reveal";

interface ExtrasSectionsProps {
  extras: ExtrasData;
  docs: DocEntry[];
  posts: BlogPost[];
  stats: { projectsCount: number; rolesCount: number; toolsCount: number };
}

export function ExtrasSections({
  extras,
  docs,
  posts,
  stats,
}: ExtrasSectionsProps) {
  const [activeDocId, setActiveDocId] = useState(docs[0]?.id ?? "");
  const [openFaqId, setOpenFaqId] = useState(extras.faqs[0]?.id ?? "");

  const activeDoc = docs.find((d) => d.id === activeDocId) ?? docs[0];

  return (
    <>
      {/* Why choose me & how I work */}
      <section id="why" className="border-b border-hairline py-20 md:py-28">
        <div className="swiss-container">
          <Reveal>
            <div className="grid grid-cols-1 gap-8 border-b border-hairline pb-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <h2 className="text-[clamp(2.2rem,5vw,4rem)] font-medium leading-[0.98] tracking-[-0.04em] text-ink">
                  Why work{" "}
                  <span className="font-serif font-normal italic">with me</span>
                </h2>
              </div>

              <div className="grid grid-cols-3 divide-x divide-hairline border border-hairline bg-surface/50 lg:col-span-5">
                <div className="p-4">
                  <p className="font-serif text-3xl italic leading-none text-accent">
                    {stats.projectsCount}+
                  </p>
                  <p className="mt-1.5 text-xs text-ink-muted">Projects</p>
                </div>
                <div className="p-4">
                  <p className="font-serif text-3xl italic leading-none text-ink">
                    {stats.rolesCount}
                  </p>
                  <p className="mt-1.5 text-xs text-ink-muted">Roles</p>
                </div>
                <div className="p-4">
                  <p className="font-serif text-3xl italic leading-none text-ink">
                    {stats.toolsCount}
                  </p>
                  <p className="mt-1.5 text-xs text-ink-muted">Tools</p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 border-b border-hairline md:grid-cols-2 lg:grid-cols-4">
            {extras.whyChooseMe.map((item, idx) => (
              <Reveal key={item.index} delay={idx * 0.04}>
                <div
                  className={`flex h-full flex-col justify-between p-6 md:p-8 ${
                    idx > 0 ? "border-t border-hairline md:border-t-0" : ""
                  } ${
                    idx % 2 === 1 ? "md:border-l md:border-hairline" : ""
                  } ${idx >= 2 ? "md:border-t md:border-hairline lg:border-t-0" : ""} ${
                    idx > 0 ? "lg:border-l lg:border-hairline" : ""
                  }`}
                >
                  <div>
                    <h3 className="text-lg font-medium tracking-[-0.02em] text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {item.summary}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14">
            <p className="text-xs font-medium text-ink-muted">How I work</p>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {extras.process.map((step, idx) => (
                <div
                  key={step.step}
                  className="border border-hairline bg-surface/40 p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl italic leading-none text-accent">
                      {step.step}
                    </span>
                    {idx < extras.process.length - 1 && (
                      <ArrowRight
                        className="hidden h-3.5 w-3.5 text-ink-muted lg:block"
                        aria-hidden="true"
                      />
                    )}
                  </div>
                  <h4 className="mt-4 text-base font-medium text-ink">
                    {step.phase}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technical Docs */}
      <section id="docs" className="border-b border-hairline py-20 md:py-28">
        <div className="swiss-container">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-6">
              <h2 className="text-[clamp(2.2rem,5vw,4rem)] font-medium leading-[0.98] tracking-[-0.04em] text-ink">
                Notes &amp;{" "}
                <span className="font-serif font-normal italic">docs</span>
              </h2>
              <p className="text-sm text-ink-muted">
                How I usually approach architecture and shipping.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 border border-hairline lg:grid-cols-12">
            <div className="divide-y divide-hairline border-b border-hairline lg:col-span-5 lg:border-b-0 lg:border-r">
              {docs.map((doc) => {
                const active = doc.id === activeDoc?.id;
                return (
                  <button
                    key={doc.id}
                    type="button"
                    onClick={() => setActiveDocId(doc.id)}
                    className={`flex w-full items-start justify-between gap-4 p-5 text-left transition-colors cursor-pointer sm:p-6 ${
                      active ? "bg-ink text-bg" : "bg-bg hover:bg-surface"
                    }`}
                  >
                    <div>
                      <span
                        className={`text-xs ${
                          active ? "text-accent" : "text-ink-muted"
                        }`}
                      >
                        {doc.category}
                      </span>
                      <h3 className="mt-1 text-base font-medium tracking-[-0.015em]">
                        {doc.title}
                      </h3>
                    </div>
                    <BookOpen
                      className={`mt-1 h-4 w-4 shrink-0 ${
                        active ? "text-accent" : "text-ink-muted"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>

            <div className="bg-surface/40 p-6 sm:p-10 lg:col-span-7">
              <AnimatePresence mode="wait">
                {activeDoc && (
                  <motion.div
                    key={activeDoc.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                  >
                    <p className="text-xs font-medium text-accent">
                      {activeDoc.category}
                    </p>
                    <h3 className="mt-2 text-2xl font-medium tracking-[-0.025em] text-ink sm:text-3xl">
                      {activeDoc.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                      {activeDoc.summary}
                    </p>

                    <ol className="mt-7 divide-y divide-hairline border-y border-hairline">
                      {activeDoc.items.map((line, i) => (
                        <li
                          key={line}
                          className="flex items-start gap-4 py-3.5 text-sm leading-relaxed text-ink"
                        >
                          <span className="text-xs font-medium text-accent">
                            {i + 1}.
                          </span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ol>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Blogs preview */}
      <section id="blogs" className="border-b border-hairline py-20 md:py-28">
        <div className="swiss-container">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-hairline pb-6">
              <h2 className="text-[clamp(2.2rem,5vw,4rem)] font-medium leading-[0.98] tracking-[-0.04em] text-ink">
                Writing
              </h2>

              <Link
                href="/blogs"
                className="group inline-flex items-center gap-2 border border-hairline bg-surface px-5 py-2.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <span>All posts ({posts.length})</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            {posts.slice(0, 3).map((post, idx) => (
              <Reveal key={post.slug} delay={idx * 0.04}>
                <Link
                  href={`/blogs/${post.slug}`}
                  className="group flex h-full flex-col justify-between border border-hairline bg-bg p-6 transition-colors hover:border-accent hover:bg-surface/60"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-ink-muted">
                      <span className="text-accent">{post.category}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="mt-4 text-xl font-medium leading-snug tracking-[-0.02em] text-ink transition-colors group-hover:text-accent">
                      {post.title}
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink-muted">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-hairline pt-4 text-xs text-ink-muted">
                    <span>{post.date}</span>
                    <span className="inline-flex items-center gap-1 font-medium text-ink group-hover:text-accent">
                      Read
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="border-b border-hairline py-20 md:py-28">
        <div className="swiss-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <h2 className="text-[clamp(2.2rem,4.6vw,3.6rem)] font-medium leading-[0.98] tracking-[-0.04em] text-ink">
                FAQ
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Common questions about my work, stack, and availability.
              </p>
            </Reveal>

            <div className="divide-y divide-hairline border-y border-hairline lg:col-span-8">
              {extras.faqs.map((faq) => {
                const open = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(open ? "" : faq.id)}
                      aria-expanded={open}
                      className="group flex w-full items-center justify-between gap-4 py-6 text-left cursor-pointer"
                    >
                      <span className="text-base font-medium tracking-[-0.015em] text-ink transition-colors group-hover:text-accent sm:text-lg">
                        {faq.question}
                      </span>
                      <Plus
                        className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                          open ? "rotate-45 text-accent" : "text-ink-muted"
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="pb-6 pr-6 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
