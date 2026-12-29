# Vinay Siddha — 2027 Portfolio Redesign Spec

**Date:** 2026-12-29
**Status:** Draft for Review
**Selected Direction:** Editorial Minimal / Swiss Spatial — Approach A (Editorial Monograph Index)

## 1. Purpose & Goals

Build a fresh 2027 portfolio website for **Vinay Siddha** (`AI Engineer & SDE`) that replaces the removed legacy cyberpunk/neon Next.js app with a timeless, quiet-luxury **Editorial Minimal / Swiss Spatial** design.

Key goals:
- Present Vinay's AI engineering, RAG, multi-agent, and full-stack work with crisp editorial clarity and zero visual clutter.
- Reuse the existing structured data under `data/` (`about.json`, `experience.json`, `projects.json`, `skills.json`) directly at build time without changing the source JSON schema.
- Ship as a fast, statically exported Next.js site (`output: 'export'`) ready for deployment to Cloudflare Pages or Vercel.
- Provide a restrained, memorable AI-engineer interaction via a keyboard-first **Command Palette (`⌘K` / `Ctrl+K`)** and a **kinetic editorial project index**.

Non-goals:
- No legacy routes from the prior site (`/mindscape`, `/social`, `/status`, `/privacy`, `/terms`, `/experience`, `/skills` standalone pages). Experience and skills live inside `/` and `/about`.
- No backend server, database, CMS, or live social scraping APIs.
- No heavy WebGL/3D shaders, particle backgrounds, custom cursors, or preloaders.

## 2. Visual System

### 2.1 Color Polarity & Tokens

Dual theme controlled via `data-theme="light" | "dark"` on `<html>`, persisted in `localStorage` under key `theme`, defaulting to **light** (warm paper) on first visit unless the user toggles it.

An inline synchronous script in `src/app/layout.tsx` `<head>` sets `data-theme` before first paint to prevent theme flicker.

| Token | Light (Default — Warm Paper) | Dark (Matte Obsidian) | Usage |
| :--- | :--- | :--- | :--- |
| `--bg` | `#F7F6F2` | `#0B0B0C` | Page canvas |
| `--surface` | `#EFECE6` | `#141416` | Subtle elevated cards, hover rows, modal panels |
| `--surface-2` | `#E7E3DA` | `#1C1C1F` | Active chips, pressed states, keyboard badges |
| `--ink` | `#111110` | `#F2F0EA` | Primary text and strong rules |
| `--ink-muted` | `#5C5A54` | `#9A968D` | Secondary copy, metadata, inactive nav |
| `--hairline` | `#D8D4CA` | `#262523` | 1px Swiss grid dividers and borders |
| `--accent` | `#D9482B` | `#F06445` | Signal Vermilion: availability pulse, active filter marker, subtle hover accents |

Rules:
- Never use neon glows, drop-shadow blobs, or saturated full-bleed backgrounds.
- Reserve `--accent` for tiny, intentional focal points (dot indicator, active filter underline/dot, arrow hover).

### 2.2 Typography

Loaded via `next/font/google` in `src/app/layout.tsx` with CSS variables attached to `<html>`:
- **Display & Body Sans:** `Plus Jakarta Sans` (`--font-sans`), weights `400`, `500`, `600`, `700`. Tight display tracking (`-0.03em` to `-0.04em`), fluid `clamp()` sizing.
- **Editorial Accent Serif:** `Instrument Serif` (`--font-serif`), weight `400`, `italic` only. Used sparingly for 1–2 focal words inside hero headlines, section titles, and monograph headings.
- **Metadata Mono:** `JetBrains Mono` (`--font-mono`), weights `400`, `500`. Used for numerical indices (`01`, `02`), years (`2025 – Present`), tech tags, and `⌘K` keycaps.

### 2.3 Grid & Spacing

- Container max width: `1320px` with responsive horizontal padding (`px-5 sm:px-8 lg:px-12`).
- 12-column Swiss layout grid on desktop with crisp `1px solid var(--hairline)` horizontal and vertical dividers defining sections and rows.
- Generous vertical section rhythm (`py-20 md:py-28`).

### 2.4 Motion Language

Implemented with `framer-motion` wrapped in `<MotionConfig reducedMotion="user">`:
- Shared editorial easing curve: `[0.22, 1, 0.36, 1]` (no bounce).
- Entrance reveals: subtle vertical offset (`y: 16 -> 0`) + opacity fade, triggered once via `viewport={{ once: true, amount: "some" }}`.
- Kinetic index hover: row label shifts slightly (`x: 6px`), index arrow shifts diagonally, and on desktop (`md+`) a floating `ProjectPlate` preview follows the hovered row smoothly.
- `CommandPalette`: crisp backdrop fade + gentle scale (`0.98 -> 1`).
- Mobile menu: slide/fade overlay with scroll lock while open.
- Under `prefers-reduced-motion: reduce`, spatial transforms and floating previews are suppressed gracefully.

## 3. Tech Stack & Configuration

- **Framework:** Next.js 15 (App Router) with `output: 'export'`, `trailingSlash: true`, and `images: { unoptimized: true }` in `next.config.ts`.
- **Language:** TypeScript (strict mode).
- **Styling:** Tailwind CSS v4 with CSS-first `@theme inline` tokens mapping directly to our CSS custom properties in `src/app/globals.css`.
- **Motion:** `framer-motion`.
- **Icons:** `lucide-react` (monoline icons matching Swiss aesthetic).
- **No external form backend:** Contact relies on a direct `mailto:` link, one-click email copy, and social/resume links (no EmailJS dependency or contact form env vars).
- **Deployment compatibility:** Outputs static bundle to `out/`, deployable cleanly to Cloudflare Pages or Vercel static hosting (`trailingSlash: true` ensures nested routes like `/projects/1/` resolve without custom rewrites).
- **SEO & Metadata:** Root `metadata` in `src/app/layout.tsx`, per-project `generateMetadata` in `src/app/projects/[id]/page.tsx`, plus static `sitemap.ts` and `robots.ts` configured with `export = 'force-static'`.

## 4. Information Architecture & Routes

| Route | Purpose | Data Source |
| :--- | :--- | :--- |
| `/` | Home editorial monograph showcase | `about.json`, `projects.json` (6 flagship), `experience.json` (4 latest), `skills.json` |
| `/projects` | Full archive of 14 projects with category filters & Index/Grid toggle | `projects.json` |
| `/projects/[id]` | Static case-study monograph page with prev/next navigation | `projects.json` (`generateStaticParams`) |
| `/about` | Narrative profile, full 8-item experience timeline, full capabilities matrix, resume link | `about.json`, `experience.json`, `skills.json` |
| `/contact` | Availability, direct email (`mailto:` + one-click copy), and social/resume links | `about.json` |
| `not-found.tsx` | Minimal Swiss-grid 404 screen linking back to `/` and `/projects` | Static |

### 4.1 Home (`/`) Sections

1. **Hero:**
   - Top metadata strip: availability pulse dot + `about.availability.status` on left, edition marker `EDITION 2027 · AI & SDE` on right.
   - Asymmetric display headline pairing `Plus Jakarta Sans` and italic `Instrument Serif` (e.g., *"Building intelligent systems with quiet precision."*), concise description from `about.description`, and compact highlights row (`RAG Systems`, `Multi-Agent AI`, `LLM Fine-tuning`, `Cloud Architecture`).
   - Primary actions: `View Selected Work` (`/projects`), `Get in Touch` (`/contact`), and a subtle `⌘K Command` trigger pill.
2. **Selected Work (`01`):**
   - Kinetic hairline index showing up to 6 flagship projects from `getFeaturedProjects()` (prefers items marked `featured: true` in `data/projects.json`, otherwise falls back to the first 6 curated projects).
   - Columns: index (`01`–`06`), project title, normalized category, primary stack preview (first 2–3 tags), and diagonal arrow link to `/projects/[id]`.
   - Desktop hover renders a subtle floating `ProjectPlate` preview card alongside the list.
   - Footer link: `View all {projects.length} projects →`.
3. **Experience Snapshot (`02`):**
   - Top 4 entries from `experience.json`'s `timeline` ordered with active/newest roles first (IDs `2`, `3`, `1`, `4`).
   - Clean 2-column hairline ledger: year / role + company + concise description.
   - Footer link: `Full timeline & background →` (`/about`).
4. **Capabilities (`03`):**
   - All 6 categories from `skills.json` laid out in a 3×2 hairline Swiss matrix (`AI & ML`, `Backend`, `Frontend`, `Databases`, `Cloud & DevOps`, `Tools & Others`) with crisp typographic tags (no loud brand icon soup).
5. **Contact CTA Band (`04`):**
   - Oversized italic serif invitation (*"Let's build something meaningful."*), email copy button, `Start a conversation` link (`/contact`), and social links.

### 4.2 Projects Archive (`/projects`)

- Monograph header with dynamic project count (`{projects.length} Selected Works & Experiments`).
- Controls bar:
  - Category filter buttons: `All`, `AI & Agents`, `Full-Stack`, `Tools & Systems` (with dynamic counts; hides empty categories automatically if future `data/projects.json` updates omit one).
  - View mode toggle: `Index` (default hairline table) / `Grid` (2-column `ProjectPlate` cards with summary and tags).
- State kept in local React state (pure client-side instant filtering with zero network requests).

### 4.3 Project Monograph (`/projects/[id]`)

- Statically pre-rendered for every project ID in `data/projects.json` via `generateStaticParams()`.
- Breadcrumb back to `/projects`.
- Monumental title + dynamic index number (`PROJECT {displayIndex}`) + category label.
- Full-width architectural `ProjectPlate` hero visual (aspect `16/7` on desktop, `4/3` on mobile) — renders a refined, desaturated wash derived from the project's `gradient` field (with a neutral stone fallback if omitted), subtle grid lines, oversized index numeral, and project monogram so empty `image` fields look intentional and editorial.
- 2-column monograph body:
  - Left column: project description and external action links (`Source Code` if `github` is non-empty, `Live Demo` if `demo` is non-empty).
  - Right column: hairline metadata table (Category, Stack tags, Repository host derived cleanly from URL).
- Bottom sequential pagination: `← Previous Project` and `Next Project →` wrapping cleanly across the ordered project list.

### 4.4 About (`/about`)

- Editorial lead introducing `about.name` (`about.title`), full `description`, `highlights`, and external `Resume` link (`about.social.resume`, omitted if blank).
- Complete chronological Experience Timeline (all entries from `experience.json`'s `timeline`, ordered newest-first: active `Present` entries first, then descending year).
- Full Capabilities matrix from `skills.json`.

### 4.5 Contact (`/contact`)

- Availability status pill (`about.availability.status` and active indicator driven by `isActive`).
- Oversized editorial email link (`mailto:` to `about.social.email`) paired with a one-click copy-to-clipboard button with subtle inline `"Copied"` confirmation.
- Hairline index of social and external links (`GitHub`, `LinkedIn`, `X / Twitter`, `Resume` — each rendered only when present in `about.json`).
- No contact form, no EmailJS dependency, and no backend required.

## 5. Data Layer (`src/lib/content.ts`)

Single build-time adapter reading `data/*.json` directly via ES imports, designed to stay resilient as `data/` is updated over time (no hardcoded counts or brittle assumptions about project IDs):
- `getAbout()`: returns typed `AboutData` from `data/about.json` (tolerating optional empty social URLs).
- `getTimeline()`: returns typed `ExperienceItem[]` from `data/experience.json` `timeline`, sorted newest-first (active `Present` entries first, then descending parsed 4-digit year, then original order).
- `getSkillCategories()`: returns typed `SkillCategory[]` from `data/skills.json`.
- `getProjects()`: returns typed `ProjectItem[]` from `data/projects.json` enriched with:
  - `slug`: string form of `id`
  - `displayIndex`: zero-padded position (`01`, `02`, …)
  - `category`: uses optional `project.category` if added to `data/projects.json` later; otherwise classifies cleanly from `tags` and `title`/`description` keywords (`AI & Agents`, `Full-Stack`, `Tools & Systems`) so newly added projects are categorized automatically.
  - `featured`: uses optional `project.featured` boolean if present; otherwise falls back to known strong IDs if they exist, then pads up to 6 from the top of `projects.json`.
- `getFeaturedProjects(limit = 6)`: returns up to `limit` featured projects in display order for `/`.
- `getProjectById(id: string)`: finds matching project by stringified `id` or returns `undefined`.
- `getAdjacentProjects(id: string)`: returns `{ prev, next }` wrapping across `getProjects()`.
- Note: UI copy always derives counts dynamically (`projects.length`, `timeline.length`, `categories.length`), so updating `data/*.json` automatically updates the entire site on rebuild.

## 6. Component Structure

```text
src/
├── app/
│   ├── globals.css           # Design tokens, base typography, Swiss grid helpers
│   ├── layout.tsx            # Fonts, inline theme-init script, ThemeProvider, Shell
│   ├── not-found.tsx         # Minimal 404
│   ├── robots.ts             # Static robots.txt generator
│   ├── sitemap.ts            # Static sitemap.xml generator
│   ├── page.tsx              # Home monograph showcase
│   ├── about/page.tsx        # Bio, full 8-item timeline, capabilities
│   ├── contact/page.tsx      # Availability, socials, ContactForm
│   └── projects/
│       ├── page.tsx          # Archive hosting ProjectsBrowser
│       └── [id]/page.tsx     # Static case-study monograph
├── components/
│   ├── ThemeProvider.tsx     # Theme state + CommandPalette open context
│   ├── ThemeToggle.tsx       # Minimal Sun/Moon/Label toggle button
│   ├── Navbar.tsx            # Sticky hairline header + mobile drawer
│   ├── Footer.tsx            # Minimal 2027 edition colophon
│   ├── CommandPalette.tsx    # ⌘K / Ctrl+K modal with keyboard navigation
│   ├── Hero.tsx              # Asymmetric Swiss editorial hero
│   ├── ProjectPlate.tsx      # Architectural typographic/gradient-wash visual plate
│   ├── ProjectIndex.tsx      # Kinetic hairline list + desktop hover preview
│   ├── ProjectsBrowser.tsx   # Client filter + Index/Grid toggle
│   ├── Reveal.tsx            # Thin Framer Motion scroll-reveal wrapper
│   └── CopyEmailButton.tsx   # Reusable one-click email copy with inline state
└── lib/
    └── content.ts            # Typed data adapter & category/featured mappings
```

## 7. Command Palette (`⌘K` / `Ctrl+K`)

Global keyboard shortcut registered inside `CommandPalette`:
- Opens with `⌘K` (macOS) or `Ctrl+K` (Windows/Linux), or by clicking the `⌘K` button in `Navbar` or `Hero`.
- Closes with `Escape`, backdrop click, or selecting an action.
- Arrow Up / Arrow Down move selection; `Enter` executes.
- Grouped actions:
  - **Navigate:** Home, Projects, About, Contact.
  - **Projects:** All projects from `data/projects.json` (searchable by title, category, or tech tag).
  - **Actions:** Toggle Light/Dark Theme, Copy Email (from `about.social.email`), Open Resume (when present).
  - **Social:** GitHub, LinkedIn, X/Twitter (each shown when present in `about.json`).
- Focus moves automatically to the search input on open and returns cleanly on close.

## 8. Error Handling & Accessibility

- Semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`), visible `:focus-visible` outlines using `--accent`, proper contrast ratios in both light and dark modes (WCAG AA).
- Empty `image` fields never emit broken `<img>` tags; `ProjectPlate` handles every project deterministically.
- Missing `demo`, `github`, or social URLs omit the corresponding action link cleanly.
- Clipboard copy provides fallback feedback if `navigator.clipboard` is unavailable in restricted contexts.
- `CommandPalette` includes `role="dialog"`, `aria-modal="true"`, `aria-label`, and full keyboard navigation.

## 9. Verification Plan

After implementation:
1. Run `npx tsc --noEmit` — zero TypeScript errors.
2. Run `npm run lint` — zero lint errors.
3. Run `npm run build` — static export completes cleanly to `out/`, including every `/projects/[id]` page derived from `data/projects.json`.
4. Inspect live pages in browser (desktop `1440×900` and mobile `390×844`):
   - Light (default warm paper) and Dark (obsidian) themes render crisply with no flash on reload.
   - Zero console errors or broken links/assets.
   - Home Selected Work hover preview works on desktop and degrades cleanly on touch/mobile.
   - `⌘K` / `Ctrl+K` palette opens, filters, navigates with keyboard, and toggles theme.
   - `/projects` filters (`All`, `AI & Agents`, `Full-Stack`, `Tools & Systems`) and `Index` / `Grid` toggle update cleanly.
   - Project detail routes load correctly with working Previous/Next pagination and conditional `Live Demo` links.
   - `/about` displays every timeline role and skill category from `data/`.
   - `/contact` renders direct `mailto:` link, one-click email copy feedback, and social/resume links cleanly.
