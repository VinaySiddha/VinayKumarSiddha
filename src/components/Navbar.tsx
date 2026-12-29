"use client";

import { Moon, Search, Sun } from "lucide-react";
import { useUI } from "./ThemeProvider";

export function Navbar({ brandName }: { brandName: string }) {
  const { theme, toggleTheme, openPalette } = useUI();

  return (
    <>
      <a
        href="#intro"
        className="fixed left-5 top-5 z-40 inline-flex items-center gap-2 bg-bg/80 px-2.5 py-1.5 text-sm font-semibold tracking-[-0.02em] text-ink backdrop-blur-md transition-colors hover:text-accent"
      >
        <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
        <span>{brandName}</span>
      </a>

      <div className="fixed right-5 top-5 z-40 flex items-center gap-1.5">
        <button
          type="button"
          onClick={openPalette}
          aria-label="Search"
          className="inline-flex h-8 items-center gap-1.5 border border-hairline bg-bg/85 px-2.5 text-xs text-ink-muted backdrop-blur-md transition-colors hover:border-ink/40 hover:text-ink cursor-pointer"
        >
          <Search className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="hidden sm:inline">Search</span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          className="inline-flex h-8 w-8 items-center justify-center border border-hairline bg-bg/85 text-ink-muted backdrop-blur-md transition-colors hover:border-ink/40 hover:text-ink cursor-pointer"
        >
          {theme === "light" ? (
            <Moon className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Sun className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>
    </>
  );
}
