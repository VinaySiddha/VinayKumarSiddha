"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { MotionConfig } from "framer-motion";

export type ThemeMode = "light" | "dark";

interface UIContextValue {
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  isPaletteOpen: boolean;
  openPalette: () => void;
  closePalette: () => void;
  togglePalette: () => void;
  activeProjectSlug: string | null;
  openProject: (slug: string) => void;
  closeProject: () => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>("light");
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [activeProjectSlug, setActiveProjectSlug] = useState<string | null>(null);

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    if (current === "dark" || current === "light") {
      setThemeState(current);
      return;
    }
    try {
      const saved = window.localStorage.getItem("theme");
      if (saved === "dark" || saved === "light") {
        setThemeState(saved);
        document.documentElement.setAttribute("data-theme", saved);
      }
    } catch {
      // Ignore storage access errors in restricted browsers.
    }
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
    document.documentElement.setAttribute("data-theme", next);
    try {
      window.localStorage.setItem("theme", next);
    } catch {
      // Ignore storage access errors.
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: ThemeMode = prev === "light" ? "dark" : "light";
      document.documentElement.setAttribute("data-theme", next);
      try {
        window.localStorage.setItem("theme", next);
      } catch {
        // Ignore storage access errors.
      }
      return next;
    });
  }, []);

  const openPalette = useCallback(() => setIsPaletteOpen(true), []);
  const closePalette = useCallback(() => setIsPaletteOpen(false), []);
  const togglePalette = useCallback(() => setIsPaletteOpen((v) => !v), []);

  const openProject = useCallback((slug: string) => {
    setActiveProjectSlug(slug);
    setIsPaletteOpen(false);
  }, []);
  const closeProject = useCallback(() => setActiveProjectSlug(null), []);

  return (
    <UIContext.Provider
      value={{
        theme,
        setTheme,
        toggleTheme,
        isPaletteOpen,
        openPalette,
        closePalette,
        togglePalette,
        activeProjectSlug,
        openProject,
        closeProject,
      }}
    >
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </UIContext.Provider>
  );
}

export function useUI(): UIContextValue {
  const ctx = useContext(UIContext);
  if (!ctx) {
    throw new Error("useUI must be used within ThemeProvider");
  }
  return ctx;
}
