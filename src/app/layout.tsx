import type { Metadata } from "next";
import {
  Instrument_Serif,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { BlueprintHud } from "@/components/BlueprintHud";
import { CommandPalette } from "@/components/CommandPalette";
import { Navbar } from "@/components/Navbar";
import { ProjectDossierDrawer } from "@/components/ProjectDossierDrawer";
import { ThemeProvider } from "@/components/ThemeProvider";
import { getAbout, getProjects, getSocialLinks } from "@/lib/content";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  variable: "--font-serif",
  display: "swap",
});

const about = getAbout();

export const metadata: Metadata = {
  title: `${about.name} — ${about.title}`,
  description: about.description,
  openGraph: {
    title: `${about.name} — ${about.title}`,
    description: about.description,
    type: "website",
  },
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var theme = (stored === 'dark' || stored === 'light') ? stored : 'light';
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const projects = getProjects();
  const socialLinks = getSocialLinks(about);

  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${plusJakartaSans.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col bg-bg text-ink antialiased">
        <ThemeProvider>
          <Navbar brandName={about.name} />
          <main className="flex-1">{children}</main>
          <BlueprintHud />
          <ProjectDossierDrawer projects={projects} />
          <CommandPalette
            projects={projects.map((p) => ({
              slug: p.slug,
              displayIndex: p.displayIndex,
              title: p.title,
              category: p.category,
              tags: p.tags.map((t) => t.name),
            }))}
            email={about.social?.email}
            socialLinks={socialLinks}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
