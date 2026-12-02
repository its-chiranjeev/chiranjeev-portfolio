"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { SkillCategory } from "@/types/skill";

interface StackItem {
  name: string;
  bg: string;
  fg: string;
  mark: string | "react-atom";
}

const STACK_DATA: Record<string, StackItem[]> = {
  Languages: [
    { name: "TypeScript", bg: "#3178c6", fg: "#fff", mark: "TS" },
    { name: "JavaScript", bg: "#f7df1e", fg: "#000", mark: "JS" },
    { name: "Java", bg: "#e76f00", fg: "#fff", mark: "Jv" },
    { name: "SQL", bg: "#336791", fg: "#fff", mark: "SQL" },
    { name: "C / C++", bg: "#00599c", fg: "#fff", mark: "C++" },
  ],
  Frontend: [
    { name: "React", bg: "#20232a", fg: "#61dafb", mark: "react-atom" },
    { name: "Next.js", bg: "#000", fg: "#fff", mark: "N" },
    { name: "Tailwind CSS", bg: "#06b6d4", fg: "#fff", mark: "TW" },
    { name: "HTML & CSS", bg: "#e34f26", fg: "#fff", mark: "H5" },
    { name: "Redux Toolkit", bg: "#764abc", fg: "#fff", mark: "Rx" },
    { name: "GSAP", bg: "#0ae448", fg: "#000", mark: "Gs" },
  ],
  Backend: [
    { name: "Node.js", bg: "#339933", fg: "#fff", mark: "No" },
    { name: "NestJS", bg: "#e0234e", fg: "#fff", mark: "Ne" },
    { name: "Express.js", bg: "#222", fg: "#fff", mark: "ex" },
    { name: "REST APIs", bg: "#5b3df5", fg: "#fff", mark: "API" },
    { name: "Socket.IO", bg: "#010101", fg: "#fff", mark: "IO" },
    { name: "JWT", bg: "#d63aff", fg: "#fff", mark: "JWT" },
  ],
  Database: [
    { name: "PostgreSQL", bg: "#336791", fg: "#fff", mark: "Pg" },
    { name: "MySQL", bg: "#00758f", fg: "#fff", mark: "My" },
    { name: "MongoDB", bg: "#47a248", fg: "#fff", mark: "Mg" },
    { name: "TypeORM", bg: "#e83524", fg: "#fff", mark: "TO" },
    { name: "Redis", bg: "#dc382d", fg: "#fff", mark: "Rd" },
    { name: "Prisma", bg: "#0c344b", fg: "#fff", mark: "Pr" },
  ],
  "Cloud & DevOps": [
    { name: "AWS", bg: "#ff9900", fg: "#232f3e", mark: "AWS" },
    { name: "Docker", bg: "#2496ed", fg: "#fff", mark: "Dk" },
    { name: "Nginx", bg: "#009639", fg: "#fff", mark: "Nx" },
    { name: "Git", bg: "#f05032", fg: "#fff", mark: "Git" },
    { name: "GitHub", bg: "#181717", fg: "#fff", mark: "GH" },
    { name: "Linux", bg: "#fcc624", fg: "#000", mark: "Lx" },
    { name: "Vercel", bg: "#000", fg: "#fff", mark: "▲" },
  ],
  "Tools & Testing": [
    { name: "Jest", bg: "#c21325", fg: "#fff", mark: "Jt" },
    { name: "Supertest", bg: "#1f2937", fg: "#fff", mark: "St" },
    { name: "Swagger", bg: "#85ea2d", fg: "#173647", mark: "Sw" },
    { name: "Postman", bg: "#ff6c37", fg: "#fff", mark: "Pm" },
    { name: "VS Code", bg: "#007acc", fg: "#fff", mark: "VS" },
  ],
};

const CATEGORY_KEYS = ["All", ...Object.keys(STACK_DATA)] as const;
const TOTAL_STACK_COUNT = Object.values(STACK_DATA).reduce(
  (sum, items) => sum + items.length,
  0
);

function ReactAtomSvg() {
  return (
    <svg
      viewBox="-12 -12 24 24"
      fill="none"
      stroke="#61dafb"
      strokeWidth="1.2"
      className="w-[28px] h-[28px]"
      aria-hidden="true"
    >
      <circle r="1.8" fill="#61dafb" />
      <ellipse rx="10" ry="4" />
      <ellipse rx="10" ry="4" transform="rotate(60)" />
      <ellipse rx="10" ry="4" transform="rotate(120)" />
    </svg>
  );
}

interface SkillsSectionProps {
  categories?: SkillCategory[];
}

export function SkillsSection({ categories: _ }: SkillsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const fbarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        fbarRef.current &&
        !fbarRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };
    document.addEventListener("click", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("click", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const visibleItems = useMemo<StackItem[]>(() => {
    if (activeCategory === "All") {
      return Object.values(STACK_DATA).flat();
    }
    return STACK_DATA[activeCategory] ?? [];
  }, [activeCategory]);

  const getCategoryCount = (category: string): number => {
    if (category === "All") return TOTAL_STACK_COUNT;
    return STACK_DATA[category]?.length ?? 0;
  };

  const handleSelectCategory = (category: string) => {
    setActiveCategory(category);
    setMenuOpen(false);
  };

  return (
    <section
      id="stack"
      className="py-[64px] min-[901px]:py-[92px] border-b border-[var(--line)]"
    >
      <Container size="reference">
        <div>
          <span className="block font-mono font-medium text-[12px] tracking-[0.14em] uppercase text-[var(--acc)]">
            Stack
          </span>
          <h2 className="text-[clamp(30px,5vw,50px)] font-bold leading-[1.1] tracking-[-0.03em] mt-[10px] mb-[14px] text-[var(--text)]">
            The tools I <em className="not-italic text-[var(--acc)]">work with.</em>
          </h2>
          <p className="text-[var(--sec)] max-w-[640px] mb-[40px] mt-0 leading-[1.6]">
            Languages, frameworks, databases and tooling I use across projects
            and coursework.
          </p>
        </div>

        {/* .fbar */}
        <div
          ref={fbarRef}
          className="relative flex items-center gap-2 mb-6 max-[900px]:block"
        >
          {/* Desktop .tabs */}
          <div
            className="hidden min-[901px]:flex flex-wrap gap-2"
            role="tablist"
            aria-label="Technology categories"
          >
            {CATEGORY_KEYS.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectCategory(category)}
                  className={`font-mono text-[13px] px-[14px] py-[8px] rounded-full border cursor-pointer transition-colors duration-200 ${
                    isSelected
                      ? "bg-[var(--text)] text-[var(--bg)] border-[var(--text)]"
                      : "bg-transparent text-[var(--sec)] border-[var(--line)] hover:text-[var(--text)]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Mobile #fbtn */}
          <button
            id="fbtn"
            type="button"
            aria-haspopup="true"
            aria-expanded={menuOpen}
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen((prev) => !prev);
            }}
            className="inline-flex min-[901px]:hidden items-center gap-[10px] px-[16px] py-[10px] rounded-full font-medium text-[15px] border border-[var(--line)] bg-[var(--surf)] text-[var(--text)] cursor-pointer transition-colors hover:border-[var(--acc)]"
          >
            <svg
              className="w-[18px] h-[18px] fill-none stroke-current stroke-[2]"
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />
            </svg>
            <span id="fl">{activeCategory}</span>
            <svg
              className="w-[18px] h-[18px] fill-none stroke-current stroke-[2]"
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>

          {/* Mobile #fmenu */}
          {menuOpen && (
            <div
              id="fmenu"
              role="menu"
              className="min-[901px]:hidden absolute top-[calc(100%+8px)] left-0 right-0 z-20 bg-[var(--surf)] border border-[var(--line)] rounded-[16px] p-2 shadow-[0_18px_40px_rgba(0,0,0,0.18)]"
            >
              {CATEGORY_KEYS.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="menuitemradio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectCategory(category)}
                    className={`flex justify-between w-full border-0 text-[15px] px-[14px] py-[12px] rounded-[10px] cursor-pointer text-left ${
                      isSelected
                        ? "bg-[var(--soft)] text-[var(--acc)] font-medium"
                        : "bg-transparent text-[var(--text)]"
                    }`}
                  >
                    <span>{category}</span>
                    <span>{getCategoryCount(category)}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* .grid */}
        <div className="grid grid-cols-2 min-[521px]:grid-cols-3 min-[901px]:grid-cols-[repeat(auto-fill,minmax(128px,1fr))] gap-3">
          {visibleItems.map((item, index) => (
            <div
              key={`${activeCategory}-${item.name}`}
              style={{ animationDelay: `${index * 25}ms` }}
              className="ref-tile-pop flex flex-col items-center gap-3 px-[10px] py-[20px] border border-[var(--line)] rounded-[18px] bg-[var(--surf)] text-[14px] font-medium text-[var(--text)] text-center transition-all duration-200 hover:-translate-y-1 hover:border-[var(--acc)]"
            >
              <div
                style={{ backgroundColor: item.bg, color: item.fg }}
                className="w-[44px] h-[44px] rounded-[12px] grid place-items-center font-bold text-[15px] tracking-[-0.04em] shrink-0"
                aria-hidden="true"
              >
                {item.mark === "react-atom" ? <ReactAtomSvg /> : item.mark}
              </div>
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
