"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import React from "react";
import type {
  AboutData,
  BlogPost,
  DocEntry,
  ExperienceItem,
  ExtrasData,
  ProjectCategory,
  ProjectItem,
  SkillCategory,
  SocialLink,
} from "@/lib/content";
import { CopyEmailButton } from "./CopyEmailButton";
import { ExtrasSections } from "./ExtrasSections";
import { HorizontalGallery } from "./HorizontalGallery";
import { InteractiveSkillGraph } from "./InteractiveSkillGraph";
import { ProjectArtwork } from "./ProjectArtwork";
import { Reveal } from "./Reveal";
import { TimelineScrubber } from "./TimelineScrubber";
import { useUI } from "./ThemeProvider";

interface MonographPortfolioProps {
  about: AboutData;
  projects: ProjectItem[];
  categories: { category: ProjectCategory | "All"; count: number }[];
  timeline: ExperienceItem[];
  skills: SkillCategory[];
  socialLinks: SocialLink[];
  extras: ExtrasData;
  docs: DocEntry[];
  posts: BlogPost[];
}

export function MonographPortfolio({
  about,
  projects,
  categories,
  timeline,
  skills,
  socialLinks,
  extras,
  docs,
  posts,
}: MonographPortfolioProps) {
  const { openProject } = useUI();

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rawInvX = useMotionValue(0);
  const rawInvY = useMotionValue(0);
  const smoothX = useSpring(px, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(py, { stiffness: 120, damping: 20 });
  const invX = useSpring(rawInvX, { stiffness: 100, damping: 22 });
  const invY = useSpring(rawInvY, { stiffness: 100, damping: 22 });

  const handleHeroMove = (e: React.MouseEvent<HTMLElement>) => {
    const nx = e.clientX / window.innerWidth - 0.5;
    const ny = e.clientY / window.innerHeight - 0.5;
    px.set(nx * 24);
    py.set(ny * 18);
    rawInvX.set(nx * -18);
    rawInvY.set(ny * -12);
  };

  const email = about.social?.email?.trim() ?? "";

  return (
    <div className="bg-bg text-ink">
      {/* Hero */}
      <section
        id="intro"
        onMouseMove={handleHeroMove}
        className="relative flex min-h-[calc(100vh)] flex-col justify-between overflow-hidden border-b border-hairline"
      >
        <div
          aria-hidden="true"
          className="swiss-grid-pattern pointer-events-none absolute inset-0 opacity-25"
        />

        {/* Subtle floating project previews on wide screens */}
        {projects[1] && (
          <motion.button
            type="button"
            onClick={() => openProject(projects[1].slug)}
            style={{ x: smoothX, y: smoothY }}
            aria-label={`View ${projects[1].title}`}
            className="group absolute right-[5%] top-[18%] z-10 hidden w-[225px] overflow-hidden border border-hairline bg-bg shadow-xl xl:block cursor-pointer"
          >
            <div className="aspect-[16/10] overflow-hidden">
              <ProjectArtwork project={projects[1]} />
            </div>
            <div className="border-t border-hairline px-3 py-2 text-left text-xs text-ink-muted truncate">
              {projects[1].title}
            </div>
          </motion.button>
        )}

        {projects[0] && (
          <motion.button
            type="button"
            onClick={() => openProject(projects[0].slug)}
            style={{ x: invX, y: invY }}
            aria-label={`View ${projects[0].title}`}
            className="group absolute bottom-[18%] left-[4%] z-10 hidden w-[210px] overflow-hidden border border-hairline bg-bg shadow-xl xl:block cursor-pointer"
          >
            <div className="aspect-[16/10] overflow-hidden">
              <ProjectArtwork project={projects[0]} />
            </div>
            <div className="border-t border-hairline px-3 py-2 text-left text-xs text-ink-muted truncate">
              {projects[0].title}
            </div>
          </motion.button>
        )}

        <div className="swiss-container relative z-20 flex flex-wrap items-center justify-center gap-3 pt-24 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${
                about.availability.isActive ? "bg-accent" : "bg-ink-muted"
              }`}
              aria-hidden="true"
            />
            {about.availability.status}
          </span>
        </div>

        <div className="swiss-container relative z-20 my-auto py-12 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mx-auto max-w-5xl text-[clamp(3rem,8.4vw,7.4rem)] font-medium leading-[0.94] tracking-[-0.045em] text-ink"
          >
            I build{" "}
            <span className="font-serif text-[1.06em] font-normal italic text-accent">
              useful
            </span>{" "}
            AI software.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-ink-muted"
          >
            {about.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#work"
              className="group inline-flex items-center gap-2 bg-ink px-6 py-3 text-sm font-medium text-bg transition-colors hover:bg-accent"
            >
              <span>See projects</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-hairline bg-bg px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              Email me
            </a>
          </motion.div>
        </div>

        <div className="swiss-container relative z-20 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-hairline py-4 text-xs text-ink-muted">
          {about.highlights.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
      </section>

      <HorizontalGallery projects={projects} categories={categories} />

      <TimelineScrubber timeline={timeline} />

      <InteractiveSkillGraph categories={skills} />

      <ExtrasSections
        extras={extras}
        docs={docs}
        posts={posts}
        stats={{
          projectsCount: projects.length,
          rolesCount: timeline.length,
          toolsCount: skills.reduce((sum, g) => sum + g.skills.length, 0),
        }}
      />

      {/* Contact */}
      <section id="contact" className="scroll-mt-14 py-20 md:py-28">
        <div className="swiss-container grid grid-cols-1 gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <h2 className="text-[clamp(2.2rem,5vw,4.2rem)] font-medium leading-[1.02] tracking-[-0.04em] text-ink">
              Want to work{" "}
              <span className="font-serif font-normal italic">together?</span>
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink-muted">
              I&apos;m open to software engineering and AI roles, internships,
              and project collaborations. Email me anytime.
            </p>

            {email && (
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 bg-ink px-6 py-3 text-sm font-medium text-bg transition-colors hover:bg-accent"
                >
                  <span>{email}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <CopyEmailButton email={email} />
              </div>
            )}
          </Reveal>

          <Reveal
            delay={0.06}
            className="lg:col-span-5 lg:border-l lg:border-hairline lg:pl-10"
          >
            <p className="text-xs font-medium text-ink-muted">Elsewhere</p>
            <div className="mt-4 divide-y divide-hairline border-y border-hairline">
              {socialLinks.map((link) => (
                <a
                  key={link.key}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-4 text-sm font-medium text-ink transition-colors hover:text-accent"
                >
                  <span>{link.label}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-ink-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>

            <p className="mt-8 text-xs text-ink-muted">
              © 2027 {about.name}
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
