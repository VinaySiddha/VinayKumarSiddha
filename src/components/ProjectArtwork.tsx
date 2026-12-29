"use client";

import React from "react";
import type { ProjectItem } from "@/lib/content";

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function seeded(seed: number, idx: number): number {
  const x = Math.sin(seed * 0.001 + idx * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

type ArtworkKind =
  | "rag-pdf"
  | "multi-agent"
  | "shopping"
  | "qr-cert"
  | "font-specimen"
  | "movie-recommender"
  | "chat-bot"
  | "matchmaking"
  | "portal"
  | "molecular"
  | "generative";

function detectKind(project: ProjectItem): ArtworkKind {
  const t = `${project.title} ${project.description} ${project.tags.map((x) => x.name).join(" ")}`.toLowerCase();
  if (/\bpdf\b|\brag\b/.test(t) && /pdf|document|answering/.test(t)) return "rag-pdf";
  if (/font|previewtool|typography/.test(t)) return "font-specimen";
  if (/qr|certificate|certicraft|reportlab/.test(t)) return "qr-cert";
  if (/whatsapp|quiz bot|baileys/.test(t)) return "chat-bot";
  if (/movie|aimpact|film/.test(t)) return "movie-recommender";
  if (/shopping|commerce|buy/.test(t)) return "shopping";
  if (/matchmaking|match/.test(t)) return "matchmaking";
  if (/pharmacy|college|medical/.test(t)) return "molecular";
  if (/crewai|multi-agent|autonomous agent/.test(t)) return "multi-agent";
  if (/mlsc|portal|club|resume/.test(t)) return "portal";
  return "generative";
}

function renderScene(kind: ArtworkKind, seed: number) {
  switch (kind) {
    case "rag-pdf":
      return (
        <>
          {/* Layered PDF sheets + retrieval beam */}
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={68 + i * 24}
              y={54 - i * 10}
              width="120"
              height="148"
              fill="var(--bg)"
              stroke="currentColor"
              strokeWidth={i === 2 ? "1.6" : "0.9"}
              opacity={0.45 + i * 0.25}
            />
          ))}
          {[0, 1, 2, 3, 4].map((line) => (
            <line
              key={line}
              x1="132"
              y1={64 + line * 22}
              x2={212 - (line === 4 ? 34 : 0)}
              y2={64 + line * 22}
              stroke={line === 2 ? "var(--accent)" : "currentColor"}
              strokeWidth={line === 2 ? "2.4" : "1"}
              opacity={line === 2 ? 1 : 0.45}
            />
          ))}
          {/* Retrieval rays into vector cluster */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const cx = 310 + seeded(seed, i + 1) * 76;
            const cy = 48 + i * 26;
            return (
              <g key={i}>
                <path
                  d={`M 236 108 C 266 108, 276 ${cy}, ${cx} ${cy}`}
                  stroke="var(--accent)"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                  opacity="0.7"
                />
                <circle
                  cx={cx}
                  cy={cy}
                  r={i % 2 === 0 ? 5.5 : 3.5}
                  fill={i === 2 ? "var(--accent)" : "currentColor"}
                  opacity={i === 2 ? 1 : 0.65}
                />
              </g>
            );
          })}
        </>
      );

    case "multi-agent":
      return (
        <>
          {/* Concentric orchestration rings */}
          <circle cx="220" cy="120" r="88" stroke="currentColor" strokeWidth="0.75" strokeDasharray="4 4" opacity="0.35" />
          <circle cx="220" cy="120" r="54" stroke="currentColor" strokeWidth="0.9" opacity="0.5" />
          {/* Orbital agent nodes */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const angle = (i / 6) * Math.PI * 2 + seeded(seed, 2) * 0.4;
            const r = i % 2 === 0 ? 88 : 54;
            const nx = 220 + Math.cos(angle) * r;
            const ny = 120 + Math.sin(angle) * r;
            return (
              <g key={i}>
                <line
                  x1="220"
                  y1="120"
                  x2={nx}
                  y2={ny}
                  stroke={i === 0 || i === 3 ? "var(--accent)" : "currentColor"}
                  strokeWidth="1.2"
                  opacity="0.65"
                />
                <rect
                  x={nx - 11}
                  y={ny - 11}
                  width="22"
                  height="22"
                  fill="var(--bg)"
                  stroke={i === 0 ? "var(--accent)" : "currentColor"}
                  strokeWidth="1.4"
                />
                <circle cx={nx} cy={ny} r="3" fill={i === 0 ? "var(--accent)" : "currentColor"} />
              </g>
            );
          })}
          {/* Central orchestrator core */}
          <rect x="200" y="100" width="40" height="40" fill="var(--accent)" />
          <circle cx="220" cy="120" r="8" fill="var(--bg)" />
        </>
      );

    case "qr-cert":
      return (
        <>
          {/* Certificate border frame */}
          <rect x="66" y="34" width="308" height="172" fill="var(--bg)" stroke="currentColor" strokeWidth="1.2" opacity="0.65" />
          <rect x="76" y="44" width="288" height="152" fill="none" stroke="currentColor" strokeWidth="0.7" strokeDasharray="3 3" opacity="0.4" />
          {/* Deterministic QR-inspired verification grid */}
          {Array.from({ length: 7 }).map((_, row) =>
            Array.from({ length: 7 }).map((__, col) => {
              const on = seeded(seed, row * 7 + col) > 0.44;
              if (!on) return null;
              const isCorner = (row < 2 && col < 2) || (row < 2 && col > 4) || (row > 4 && col < 2);
              return (
                <rect
                  key={`${row}-${col}`}
                  x={108 + col * 14}
                  y={71 + row * 14}
                  width="11"
                  height="11"
                  fill={isCorner ? "var(--accent)" : "currentColor"}
                  opacity={isCorner ? 0.95 : 0.72}
                />
              );
            }),
          )}
          {/* Precision seal + verified lines */}
          <circle cx="298" cy="120" r="36" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
          <circle cx="298" cy="120" r="26" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 3" opacity="0.6" />
          <path d="M 286 120 L 295 129 L 311 111" stroke="var(--accent)" strokeWidth="2.4" fill="none" />
        </>
      );

    case "font-specimen":
      return (
        <>
          {/* Typographic drafting baselines */}
          {[56, 86, 152, 184].map((y, idx) => (
            <g key={y}>
              <line
                x1="36"
                y1={y}
                x2="404"
                y2={y}
                stroke={idx === 2 ? "var(--accent)" : "currentColor"}
                strokeWidth={idx === 2 ? "1.3" : "0.7"}
                strokeDasharray={idx === 1 ? "4 4" : undefined}
                opacity={idx === 2 ? 0.9 : 0.35}
              />
            </g>
          ))}
          <text
            x="92"
            y="152"
            fontFamily="var(--font-serif)"
            fontStyle="italic"
            fontSize="126"
            fill="currentColor"
          >
            Aa
          </text>
          <text
            x="266"
            y="152"
            fontFamily="var(--font-sans)"
            fontWeight="600"
            fontSize="94"
            fill="var(--accent)"
            opacity="0.9"
          >
            Gg
          </text>
          <circle cx="242" cy="86" r="3.5" fill="var(--accent)" />
          <circle cx="92" cy="152" r="3.5" fill="currentColor" />
        </>
      );

    case "chat-bot":
      return (
        <>
          {/* Cadence message blocks */}
          <rect x="64" y="42" width="168" height="36" fill="var(--bg)" stroke="currentColor" strokeWidth="1.2" />
          <rect x="208" y="92" width="168" height="36" fill="var(--accent)" opacity="0.92" />
          <rect x="64" y="142" width="194" height="36" fill="var(--bg)" stroke="currentColor" strokeWidth="1.2" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <rect
              key={i}
              x={84 + i * 18}
              y={56}
              width={i % 2 === 0 ? 11 : 7}
              height="6"
              fill="currentColor"
              opacity="0.55"
            />
          ))}
          <path d="M 232 110 H 348" stroke="var(--bg)" strokeWidth="2" strokeDasharray="10 6" />
          <circle cx="288" cy="160" r="14" fill="none" stroke="var(--accent)" strokeWidth="1.4" />
          <text x="283" y="165" fontFamily="var(--font-sans)" fontSize="14" fill="var(--accent)">
            ?
          </text>
        </>
      );

    case "movie-recommender":
      return (
        <>
          {/* Film strip frame */}
          <rect x="52" y="46" width="336" height="148" fill="none" stroke="currentColor" strokeWidth="1.3" opacity="0.7" />
          {Array.from({ length: 10 }).map((_, i) => (
            <React.Fragment key={i}>
              <rect x={64 + i * 32} y="54" width="16" height="10" fill="currentColor" opacity="0.35" />
              <rect x={64 + i * 32} y="176" width="16" height="10" fill="currentColor" opacity="0.35" />
            </React.Fragment>
          ))}
          {/* Recommendation cluster vector */}
          <polygon points="104,120 330,78 330,162" fill="var(--accent)" opacity="0.16" />
          <circle cx="104" cy="120" r="10" fill="var(--accent)" />
          {[0, 1, 2, 3].map((i) => {
            const cy = 88 + i * 22;
            const cx = 250 + seeded(seed, i) * 76;
            return (
              <g key={i}>
                <line x1="104" y1="120" x2={cx} y2={cy} stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
                <circle cx={cx} cy={cy} r={i === 1 ? 7 : 4.5} fill={i === 1 ? "var(--accent)" : "currentColor"} />
              </g>
            );
          })}
        </>
      );

    case "shopping":
      return (
        <>
          {/* Isometric floating commerce planes */}
          {[0, 1, 2].map((i) => (
            <polygon
              key={i}
              points={`${130 + i * 42},${68 - i * 10} ${250 + i * 42},${68 - i * 10} ${222 + i * 42},${176 - i * 10} ${102 + i * 42},${176 - i * 10}`}
              fill="var(--bg)"
              stroke={i === 2 ? "var(--accent)" : "currentColor"}
              strokeWidth={i === 2 ? "1.6" : "0.9"}
              opacity={0.45 + i * 0.25}
            />
          ))}
          <circle cx="268" cy="112" r="24" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
          <line x1="252" y1="112" x2="284" y2="112" stroke="var(--accent)" strokeWidth="1.2" />
          <line x1="268" y1="96" x2="268" y2="128" stroke="var(--accent)" strokeWidth="1.2" />
        </>
      );

    case "matchmaking":
      return (
        <>
          {/* Bipartite pairing curves */}
          {[0, 1, 2, 3].map((i) => {
            const y1 = 56 + i * 42;
            const targetIdx = (i + 1 + (seed % 2)) % 4;
            const y2 = 56 + targetIdx * 42;
            return (
              <g key={i}>
                <path
                  d={`M 104 ${y1} C 185 ${y1}, 255 ${y2}, 336 ${y2}`}
                  stroke={i === 1 ? "var(--accent)" : "currentColor"}
                  strokeWidth={i === 1 ? "2.2" : "1"}
                  fill="none"
                  opacity={i === 1 ? 0.95 : 0.45}
                />
                <circle cx="104" cy={y1} r="7" fill={i === 1 ? "var(--accent)" : "currentColor"} />
                <rect x="329" y={y2 - 7} width="14" height="14" fill="var(--bg)" stroke={i === 1 ? "var(--accent)" : "currentColor"} strokeWidth="1.5" />
              </g>
            );
          })}
        </>
      );

    case "portal":
      return (
        <>
          {/* Architectural modular dashboard wire */}
          <rect x="58" y="38" width="324" height="164" fill="var(--bg)" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
          <line x1="58" y1="68" x2="382" y2="68" stroke="currentColor" strokeWidth="0.9" opacity="0.5" />
          <circle cx="76" cy="53" r="3.5" fill="var(--accent)" />
          <circle cx="90" cy="53" r="3.5" fill="currentColor" opacity="0.35" />
          <rect x="78" y="88" width="118" height="92" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
          <rect x="212" y="88" width="150" height="40" fill="var(--accent)" opacity="0.18" stroke="var(--accent)" strokeWidth="1.1" />
          <rect x="212" y="140" width="70" height="40" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
          <rect x="292" y="140" width="70" height="40" fill="none" stroke="currentColor" strokeWidth="0.9" opacity="0.45" />
        </>
      );

    case "molecular":
      return (
        <>
          {/* Hexagonal lattice */}
          {[
            [156, 120],
            [220, 82],
            [284, 120],
            [220, 158],
          ].map(([cx, cy], i) => (
            <g key={i}>
              <polygon
                points={`${cx},${cy - 34} ${cx + 30},${cy - 17} ${cx + 30},${cy + 17} ${cx},${cy + 34} ${cx - 30},${cy + 17} ${cx - 30},${cy - 17}`}
                fill="none"
                stroke={i === 1 ? "var(--accent)" : "currentColor"}
                strokeWidth={i === 1 ? "1.6" : "1"}
                opacity={i === 1 ? 0.9 : 0.5}
              />
              <circle cx={cx} cy={cy} r="4.5" fill={i === 1 ? "var(--accent)" : "currentColor"} />
            </g>
          ))}
        </>
      );

    default:
      return (
        <>
          {/* Seeded generative interference field */}
          {Array.from({ length: 11 }).map((_, i) => {
            const amp = 24 + seeded(seed, i) * 34;
            const y = 38 + i * 16;
            return (
              <path
                key={i}
                d={`M 24 ${y} Q 124 ${y - amp}, 220 ${y} T 416 ${y}`}
                fill="none"
                stroke={i === 5 ? "var(--accent)" : "currentColor"}
                strokeWidth={i === 5 ? "2" : "0.9"}
                opacity={i === 5 ? 0.95 : 0.35 + (i % 3) * 0.12}
              />
            );
          })}
          <circle cx="220" cy="118" r="14" fill="var(--accent)" opacity="0.9" />
          <circle cx="220" cy="118" r="28" fill="none" stroke="var(--accent)" strokeWidth="1" opacity="0.45" />
        </>
      );
  }
}

interface ProjectArtworkProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectArtwork({
  project,
  className = "",
}: ProjectArtworkProps) {
  const seed = hashString(`${project.slug}-${project.title}`);
  const kind = detectKind(project);

  if (project.image) {
    return (
      <div className={`relative h-full w-full overflow-hidden bg-surface ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-surface text-ink ${className}`}
    >
      {/* Subtle architectural drafting grid */}
      <div
        aria-hidden="true"
        className="swiss-grid-pattern pointer-events-none absolute inset-0 opacity-45"
      />
      {/* Subtle radial wash from project gradient */}
      {project.gradient && (
        <div
          aria-hidden="true"
          style={{ backgroundImage: project.gradient }}
          className="pointer-events-none absolute inset-0 opacity-[0.08] saturate-50 transition-opacity duration-500 group-hover:opacity-[0.16]"
        />
      )}

      <svg
        viewBox="0 0 440 240"
        className="relative z-10 h-full w-full p-2 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        aria-label={`${project.title} generated architectural illustration`}
      >
        {renderScene(kind, seed)}
      </svg>

      {/* Corner registration ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-2.5 top-2.5 h-2.5 w-2.5 border-l border-t border-ink/35"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2.5 right-2.5 h-2.5 w-2.5 border-b border-r border-ink/35"
      />
    </div>
  );
}
