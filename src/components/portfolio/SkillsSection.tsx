"use client";

import React, { useMemo, useState } from "react";
import { Container } from "@/components/ui/Container";
import { TechLogo } from "@/components/ui/TechLogo";
import { BottomSheet, BottomSheetOption } from "@/components/ui/BottomSheet";
import { SkillCategory } from "@/types/skill";

interface StackItem {
  name: string;
  bg: string;
  fg: string;
}

const STACK_DATA: Record<string, StackItem[]> = {
  Languages: [
    { name: "TypeScript", bg: "#3178c6", fg: "#fff" },
    { name: "JavaScript", bg: "#f7df1e", fg: "#000" },
    { name: "Java", bg: "#e76f00", fg: "#fff" },
    { name: "SQL", bg: "#336791", fg: "#fff" },
    { name: "C / C++", bg: "#00599c", fg: "#fff" },
  ],
  Frontend: [
    { name: "React", bg: "#20232a", fg: "#61dafb" },
    { name: "Next.js", bg: "#000", fg: "#fff" },
    { name: "Tailwind CSS", bg: "#06b6d4", fg: "#fff" },
    { name: "HTML & CSS", bg: "#e34f26", fg: "#fff" },
    { name: "Redux Toolkit", bg: "#764abc", fg: "#fff" },
    { name: "GSAP", bg: "#0ae448", fg: "#000" },
  ],
  Backend: [
    { name: "Node.js", bg: "#339933", fg: "#fff" },
    { name: "NestJS", bg: "#e0234e", fg: "#fff" },
    { name: "Express.js", bg: "#222", fg: "#fff" },
    { name: "REST APIs", bg: "#5b3df5", fg: "#fff" },
    { name: "Socket.IO", bg: "#010101", fg: "#fff" },
    { name: "JWT", bg: "#d63aff", fg: "#fff" },
  ],
  Database: [
    { name: "PostgreSQL", bg: "#336791", fg: "#fff" },
    { name: "MySQL", bg: "#00758f", fg: "#fff" },
    { name: "MongoDB", bg: "#47a248", fg: "#fff" },
    { name: "TypeORM", bg: "#e83524", fg: "#fff" },
    { name: "Redis", bg: "#dc382d", fg: "#fff" },
    { name: "Prisma", bg: "#0c344b", fg: "#fff" },
  ],
  "Cloud & DevOps": [
    { name: "AWS", bg: "#ff9900", fg: "#232f3e" },
    { name: "Docker", bg: "#2496ed", fg: "#fff" },
    { name: "Nginx", bg: "#009639", fg: "#fff" },
    { name: "Git", bg: "#f05032", fg: "#fff" },
    { name: "GitHub", bg: "#181717", fg: "#fff" },
    { name: "Linux", bg: "#fcc624", fg: "#000" },
    { name: "Vercel", bg: "#000", fg: "#fff" },
  ],
  "Tools & Testing": [
    { name: "Jest", bg: "#c21325", fg: "#fff" },
    { name: "Supertest", bg: "#1f2937", fg: "#fff" },
    { name: "Swagger", bg: "#85ea2d", fg: "#173647" },
    { name: "Postman", bg: "#ff6c37", fg: "#fff" },
    { name: "VS Code", bg: "#007acc", fg: "#fff" },
  ],
};

const CATEGORY_KEYS = ["All", ...Object.keys(STACK_DATA)] as const;
const TOTAL_STACK_COUNT = Object.values(STACK_DATA).reduce(
  (sum, items) => sum + items.length,
  0
);

interface SkillsSectionProps {
  categories?: SkillCategory[];
}

export function SkillsSection(_props: SkillsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);

  const visibleItems = useMemo<StackItem[]>(() => {
    if (activeCategory === "All") {
      return Object.values(STACK_DATA).flat();
    }
    return STACK_DATA[activeCategory] ?? [];
  }, [activeCategory]);

  const sheetOptions = useMemo<BottomSheetOption[]>(() => {
    return CATEGORY_KEYS.map((category) => ({
      id: category,
      label: category,
      count:
        category === "All"
          ? TOTAL_STACK_COUNT
          : STACK_DATA[category]?.length ?? 0,
    }));
  }, []);

  const handleSelectCategory = (category: string) => {
    setActiveCategory(category);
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
            The tools I <em className="not-italic text-gradient-accent">work with.</em>
          </h2>
          <p className="text-[var(--sec)] max-w-[640px] mb-[40px] mt-0 leading-[1.6]">
            Languages, frameworks, databases and tooling I use across projects
            and coursework.
          </p>
        </div>

        {/* Filter Bar (.fbar) */}
        <div className="relative flex items-center gap-2 mb-6">
          {/* Desktop Tabs (>= 1024px) */}
          <div
            className="hidden lg:flex flex-wrap gap-2"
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

          {/* Mobile & Tablet Filter Trigger (< 1024px) */}
          <button
            id="fbtn"
            type="button"
            aria-haspopup="dialog"
            aria-expanded={isFilterSheetOpen}
            onClick={() => setIsFilterSheetOpen(true)}
            className="flex lg:hidden w-full items-center justify-between px-[16px] py-[11px] rounded-full font-medium text-[14px] border border-[var(--line)] bg-[var(--surf)] text-[var(--text)] cursor-pointer transition-colors hover:border-[var(--acc)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
          >
            <span className="inline-flex items-center gap-[10px]">
              <svg
                className="w-[16px] h-[16px] fill-none stroke-current stroke-[2] text-[var(--acc)]"
                viewBox="0 0 24 24"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />
              </svg>
              <span id="fl">{activeCategory}</span>
            </span>
            <svg
              className="w-[16px] h-[16px] fill-none stroke-current stroke-[2] text-[var(--sec)]"
              viewBox="0 0 24 24"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
        </div>

        {/* Mobile & Tablet Instagram-Style Bottom Sheet Filter */}
        <BottomSheet
          isOpen={isFilterSheetOpen}
          onClose={() => setIsFilterSheetOpen(false)}
          title="Filter Stack"
          description="Select a technology category"
          options={sheetOptions}
          selectedId={activeCategory}
          onSelect={handleSelectCategory}
        />

        {/* Responsive Grid: 5 columns on mobile/tablet (<1024px), auto-fill on desktop (>=1024px) */}
        <div className="grid grid-cols-5 lg:grid-cols-[repeat(auto-fill,minmax(128px,1fr))] gap-1.5 sm:gap-2.5 lg:gap-3">
          {visibleItems.map((item, index) => (
            <div
              key={`${activeCategory}-${item.name}`}
              style={{ animationDelay: `${index * 20}ms` }}
              className="ref-tile-pop flex flex-col items-center justify-center gap-1.5 sm:gap-2 lg:gap-3 px-1 py-2 sm:px-2 sm:py-3.5 lg:px-[10px] lg:py-[20px] border border-[var(--line)] rounded-[12px] sm:rounded-[14px] lg:rounded-[18px] bg-[var(--surf)] text-[9.5px] sm:text-xs lg:text-[14px] font-medium text-[var(--text)] text-center transition-all duration-200 hover:-translate-y-1 hover:border-[var(--acc)] min-w-0"
            >
              <div
                style={{ backgroundColor: item.bg, color: item.fg }}
                className="w-7 h-7 sm:w-10 sm:h-10 lg:w-[44px] lg:h-[44px] rounded-[8px] sm:rounded-[11px] lg:rounded-[12px] grid place-items-center shrink-0"
                aria-hidden="true"
              >
                <TechLogo
                  name={item.name}
                  className="w-4 h-4 sm:w-[22px] sm:h-[22px] lg:w-[26px] lg:h-[26px]"
                />
              </div>
              <span className="leading-tight break-words w-full line-clamp-2">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
