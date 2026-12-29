"use client";

import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Copy,
  FileText,
  Layers,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import type { SocialLink } from "@/lib/content";
import { EDITORIAL_EASE } from "./Reveal";
import { useUI } from "./ThemeProvider";

export interface PaletteProject {
  slug: string;
  displayIndex: string;
  title: string;
  category: string;
  tags: string[];
}

interface CommandPaletteProps {
  projects: PaletteProject[];
  email?: string;
  socialLinks: SocialLink[];
}

interface PaletteAction {
  id: string;
  group: "Chapters" | "Dossiers" | "Actions" | "External";
  label: string;
  hint?: string;
  searchText: string;
  icon: "route" | "project" | "theme" | "copy" | "external" | "resume";
  onSelect: () => void;
}

export function CommandPalette({
  projects,
  email,
  socialLinks,
}: CommandPaletteProps) {
  const router = useRouter();
  const {
    theme,
    toggleTheme,
    isPaletteOpen,
    closePalette,
    togglePalette,
    openProject,
  } = useUI();

  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        togglePalette();
      } else if (e.key === "Escape" && isPaletteOpen) {
        e.preventDefault();
        closePalette();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isPaletteOpen, closePalette, togglePalette]);

  useEffect(() => {
    if (isPaletteOpen) {
      lastFocusRef.current = document.activeElement as HTMLElement | null;
      setQuery("");
      setActiveIndex(0);
      setCopiedNotice(false);
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => {
        document.body.style.overflow = prevOverflow;
        lastFocusRef.current?.focus?.();
      };
    }
  }, [isPaletteOpen]);

  const actions = useMemo<PaletteAction[]>(() => {
    const jumpTo = (id: string) => {
      closePalette();
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    const copyEmail = () => {
      if (!email) return;
      if (navigator.clipboard && window.isSecureContext) {
        void navigator.clipboard.writeText(email);
      }
      setCopiedNotice(true);
      window.setTimeout(() => {
        setCopiedNotice(false);
        closePalette();
      }, 650);
    };

    const navActions: PaletteAction[] = [
      { id: "c-intro", group: "Chapters", label: "Intro", searchText: "intro hero top home", icon: "route", onSelect: () => jumpTo("intro") },
      { id: "c-work", group: "Chapters", label: "Projects", searchText: "work projects gallery", icon: "route", onSelect: () => jumpTo("work") },
      { id: "c-exp", group: "Chapters", label: "Experience", searchText: "experience timeline roles", icon: "route", onSelect: () => jumpTo("experience") },
      { id: "c-stack", group: "Chapters", label: "Skills & tools", searchText: "stack skills tools", icon: "route", onSelect: () => jumpTo("stack") },
      { id: "c-why", group: "Chapters", label: "Why work with me", searchText: "why work with me process", icon: "route", onSelect: () => jumpTo("why") },
      { id: "c-docs", group: "Chapters", label: "Notes & docs", searchText: "docs notes architecture", icon: "route", onSelect: () => jumpTo("docs") },
      { id: "c-blogs", group: "Chapters", label: "Blog", searchText: "blog blogs articles writing", icon: "route", onSelect: () => { closePalette(); router.push("/blogs"); } },
      { id: "c-faqs", group: "Chapters", label: "FAQ", searchText: "faq facs questions answers", icon: "route", onSelect: () => jumpTo("faqs") },
      { id: "c-contact", group: "Chapters", label: "Contact", searchText: "contact email hello", icon: "route", onSelect: () => jumpTo("contact") },
    ];

    const projectActions: PaletteAction[] = projects.map((p) => ({
      id: `proj-${p.slug}`,
      group: "Dossiers",
      label: p.title,
      hint: `${p.displayIndex} · ${p.category}`,
      searchText: `${p.title} ${p.category} ${p.tags.join(" ")}`,
      icon: "project",
      onSelect: () => openProject(p.slug),
    }));

    const utilActions: PaletteAction[] = [
      {
        id: "act-theme",
        group: "Actions",
        label: theme === "light" ? "Switch to Obsidian (Dark)" : "Switch to Paper (Light)",
        searchText: "theme dark light obsidian paper",
        icon: "theme",
        onSelect: () => {
          toggleTheme();
          closePalette();
        },
      },
    ];

    if (email && email.trim()) {
      utilActions.push({
        id: "act-email",
        group: "Actions",
        label: copiedNotice ? "Email copied" : `Copy email (${email})`,
        searchText: `copy email ${email}`,
        icon: "copy",
        onSelect: copyEmail,
      });
    }

    const socialActions: PaletteAction[] = socialLinks.map((link) => ({
      id: `soc-${link.key}`,
      group: "External",
      label: link.key === "resume" ? "Open Resume" : link.label,
      searchText: `${link.label} ${link.key}`,
      icon: link.key === "resume" ? "resume" : "external",
      onSelect: () => {
        window.open(link.href, "_blank", "noopener,noreferrer");
        closePalette();
      },
    }));

    return [...navActions, ...projectActions, ...utilActions, ...socialActions];
  }, [projects, email, socialLinks, theme, toggleTheme, closePalette, openProject, copiedNotice, router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.searchText.toLowerCase().includes(q),
    );
  }, [actions, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length === 0 ? 0 : (prev + 1) % filtered.length));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length === 0 ? 0 : (prev - 1 + filtered.length) % filtered.length));
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].onSelect();
    }
  };

  const groups: PaletteAction["group"][] = ["Chapters", "Dossiers", "Actions", "External"];

  const renderIcon = (kind: PaletteAction["icon"]) => {
    switch (kind) {
      case "project":
        return <Layers className="h-3.5 w-3.5" aria-hidden="true" />;
      case "theme":
        return theme === "light" ? <Moon className="h-3.5 w-3.5" aria-hidden="true" /> : <Sun className="h-3.5 w-3.5" aria-hidden="true" />;
      case "copy":
        return <Copy className="h-3.5 w-3.5" aria-hidden="true" />;
      case "resume":
        return <FileText className="h-3.5 w-3.5" aria-hidden="true" />;
      case "external":
        return <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />;
      default:
        return <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />;
    }
  };

  return (
    <AnimatePresence>
      {isPaletteOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
          onClick={closePalette}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-[12vh] backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, scale: 0.98, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: -4 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden border border-hairline bg-bg shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-hairline px-4 py-3.5">
              <Search className="h-4 w-4 text-ink-muted" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Jump to a chapter or open a dossier..."
                aria-label="Search commands"
                className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
              />
            </div>

            <div className="max-h-[58vh] overflow-y-auto py-2">
              {filtered.length === 0 ? (
                <p className="px-4 py-10 text-center font-sans text-xs uppercase text-ink-muted">
                  No matches for &ldquo;{query}&rdquo;
                </p>
              ) : (
                groups.map((group) => {
                  const items = filtered.filter((a) => a.group === group);
                  if (items.length === 0) return null;
                  return (
                    <div key={group} className="mb-1.5 last:mb-0">
                      <p className="px-4 py-1.5 font-sans text-[10px] uppercase tracking-[0.12em] text-ink-muted">
                        {group}
                      </p>
                      {items.map((item) => {
                        const globalIdx = filtered.indexOf(item);
                        const isActive = globalIdx === activeIndex;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(globalIdx)}
                            onClick={item.onSelect}
                            className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm cursor-pointer ${
                              isActive ? "bg-surface text-ink" : "text-ink-muted hover:text-ink"
                            }`}
                          >
                            <span className="flex min-w-0 items-center gap-3">
                              <span className={isActive ? "text-accent" : "text-ink-muted"}>
                                {renderIcon(item.icon)}
                              </span>
                              <span className="truncate font-medium">{item.label}</span>
                            </span>
                            {item.hint && (
                              <span className="shrink-0 font-sans text-[10px] uppercase tracking-[0.06em] text-ink-muted">
                                {item.hint}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
