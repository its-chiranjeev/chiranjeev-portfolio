"use client";

import { useState } from "react";
import { Database, Layers, Server } from "lucide-react";

interface ArchitectureLayer {
  id: "frontend" | "backend" | "data";
  name: string;
  role: string;
  technologies: string[];
  explanation: string;
  icon: typeof Layers;
}

const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: "frontend",
    name: "Frontend",
    role: "Client Interface",
    technologies: ["React", "Next.js", "Tailwind CSS"],
    explanation:
      "Component-driven interfaces, App Router SSR/SSG views, and responsive client state backed by strict TypeScript.",
    icon: Layers,
  },
  {
    id: "backend",
    name: "Backend",
    role: "Application & APIs",
    technologies: ["Node.js", "NestJS", "REST APIs"],
    explanation:
      "Modular NestJS services, DTO validation, JWT/RBAC guards, payment webhooks, and documented OpenAPI endpoints.",
    icon: Server,
  },
  {
    id: "data",
    name: "Data Layer",
    role: "Persistence",
    technologies: ["PostgreSQL", "MongoDB"],
    explanation:
      "Relational PostgreSQL schemas with TypeORM migrations for transactional integrity, alongside document modeling in MongoDB.",
    icon: Database,
  },
];

function LayerConnector({ active }: { active: boolean }) {
  return (
    <div
      className="flex justify-center py-1 select-none"
      aria-hidden="true"
    >
      <svg
        width="24"
        height="28"
        viewBox="0 0 24 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="overflow-visible"
      >
        <line
          x1="12"
          y1="0"
          x2="12"
          y2="22"
          stroke={active ? "var(--acc)" : "var(--border-strong)"}
          strokeWidth="1.5"
          strokeDasharray="3 3"
          className="transition-colors duration-200"
        />
        <path
          d="M8.5 18.5L12 22.5L15.5 18.5"
          stroke={active ? "var(--acc)" : "var(--border-strong)"}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-colors duration-200"
        />
        <circle
          cx="12"
          cy="6"
          r="2"
          fill="var(--acc)"
          className="motion-safe:animate-[flowDot_2.4s_ease-in-out_infinite]"
        />
      </svg>
    </div>
  );
}

export function HeroArchitecturePanel() {
  const [selectedId, setSelectedId] = useState<ArchitectureLayer["id"]>("backend");

  const activeLayer =
    ARCHITECTURE_LAYERS.find((l) => l.id === selectedId) ?? ARCHITECTURE_LAYERS[1];

  return (
    <div
      className="w-full max-w-[440px] rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-[var(--shadow-portrait)]"
      aria-label="Interactive stack architecture overview"
    >
      <style jsx>{`
        @keyframes flowDot {
          0% {
            transform: translateY(0);
            opacity: 0;
          }
          25% {
            opacity: 1;
          }
          75% {
            opacity: 1;
          }
          100% {
            transform: translateY(12px);
            opacity: 0;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          circle {
            animation: none !important;
          }
        }
      `}</style>

      {/* Panel Header */}
      <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-[var(--border-subtle)]">
        <span className="font-mono text-xs font-medium text-[var(--text-primary)]">
          Application Architecture
        </span>
        <span className="font-mono text-[11px] text-[var(--mute)]">
          Select a layer
        </span>
      </div>

      {/* Three-Tier Interactive Layers */}
      <div className="flex flex-col">
        {ARCHITECTURE_LAYERS.map((layer, index) => {
          const Icon = layer.icon;
          const isSelected = selectedId === layer.id;

          return (
            <div key={layer.id}>
              <button
                type="button"
                onClick={() => setSelectedId(layer.id)}
                onMouseEnter={() => setSelectedId(layer.id)}
                aria-pressed={isSelected}
                className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] ${
                  isSelected
                    ? "bg-[var(--acc-muted)] border-[var(--acc)]/50"
                    : "bg-[var(--bg-surface-elevated)]/70 border-[var(--border-subtle)] hover:border-[var(--border-strong)]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? "bg-[var(--acc)] text-[var(--acc-ink)] border-[var(--acc)]"
                          : "bg-[var(--bg-surface)] text-[var(--mute)] border-[var(--border-subtle)]"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                    </div>
                    <span className="text-sm font-medium text-[var(--text-primary)]">
                      {layer.name}
                    </span>
                  </div>
                  <span
                    className={`font-mono text-[11px] shrink-0 ${
                      isSelected ? "text-[var(--acc-text)]" : "text-[var(--mute)]"
                    }`}
                  >
                    {layer.role}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {layer.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`px-2 py-0.5 rounded-md font-mono text-xs border transition-colors ${
                        isSelected
                          ? "bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--acc)]/30"
                          : "bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]"
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </button>

              {index < ARCHITECTURE_LAYERS.length - 1 && (
                <LayerConnector
                  active={
                    selectedId === layer.id ||
                    selectedId === ARCHITECTURE_LAYERS[index + 1].id
                  }
                />
              )}
            </div>
          );
        })}
      </div>

      {/* Selected Layer Explanation */}
      <div
        className="mt-4 pt-4 border-t border-[var(--border-subtle)]"
        aria-live="polite"
      >
        <div className="flex items-center gap-2 mb-1">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--acc)]" aria-hidden="true" />
          <span className="font-mono text-xs font-medium text-[var(--acc-text)]">
            {activeLayer.name}
          </span>
        </div>
        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          {activeLayer.explanation}
        </p>
      </div>
    </div>
  );
}
