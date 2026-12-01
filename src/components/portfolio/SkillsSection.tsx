"use client";

import React, { useState, useMemo } from "react";
import { Container } from "@/components/ui/Container";
import { TechLogo } from "@/components/ui/TechLogo";
import { SkillCategory, SkillItem } from "@/types/skill";
import { getResolvedTechnologies } from "@/lib/skills";
import { TechnologyInfoPanel } from "@/components/skills/TechnologyInfoPanel";
import { Filter, ChevronDown } from "lucide-react";
import { BottomSheet, BottomSheetOption } from "@/components/ui/BottomSheet";
import { scrollToTarget } from "@/lib/smoothScroll";

interface StackGroupDefinition {
  id: string;
  title: string;
  description: string;
  sourceCategoryIds: string[];
}

const STACK_GROUPS: StackGroupDefinition[] = [
  {
    id: "languages",
    title: "Languages",
    description:
      "Core programming and query languages used across backend logic and web systems",
    sourceCategoryIds: ["languages"],
  },
  {
    id: "frontend",
    title: "Frontend",
    description:
      "Component-driven UI frameworks, styling, state management, and motion",
    sourceCategoryIds: ["frontend"],
  },
  {
    id: "backend",
    title: "Backend",
    description:
      "Server-side runtimes, APIs, real-time channels, and defensive security",
    sourceCategoryIds: ["backend", "security"],
  },
  {
    id: "databases",
    title: "Database & ORM",
    description:
      "Relational and document databases paired with schema-first ORMs",
    sourceCategoryIds: ["databases"],
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    description:
      "Cloud storage, hosting, reverse proxies, containers, and version control",
    sourceCategoryIds: ["cloud", "devops"],
  },
  {
    id: "tools-testing",
    title: "Tools & Testing",
    description:
      "Automated test suites, API tooling, and computer science fundamentals",
    sourceCategoryIds: ["testing", "fundamentals"],
  },
];

interface ResolvedStackGroup {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

interface SkillsSectionProps {
  categories: SkillCategory[];
}

export function SkillsSection({ categories }: SkillsSectionProps) {
  const [activeGroupId, setActiveGroupId] = useState<string>("all");
  const [selectedTechId, setSelectedTechId] = useState<string | null>(null);
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);

  const allResolvedTechnologies = useMemo(() => getResolvedTechnologies(), []);

  // Map the 9 underlying data categories cleanly into the 6 visual groups
  const groupedStack = useMemo<ResolvedStackGroup[]>(() => {
    return STACK_GROUPS.map((groupDef) => {
      const skills = groupDef.sourceCategoryIds.flatMap((catId) => {
        const found = categories.find((c) => c.id === catId);
        return found ? found.skills : [];
      });
      return {
        id: groupDef.id,
        title: groupDef.title,
        description: groupDef.description,
        skills,
      };
    });
  }, [categories]);

  const selectedTech = useMemo(() => {
    if (!selectedTechId) return null;
    return allResolvedTechnologies.find((t) => t.id === selectedTechId) || null;
  }, [selectedTechId, allResolvedTechnologies]);

  const findGroupForCategory = (categoryId: string): string => {
    const match = STACK_GROUPS.find((g) =>
      g.sourceCategoryIds.includes(categoryId)
    );
    return match ? match.id : "all";
  };

  // Interactive selection handler
  const handleSelectTech = (id: string) => {
    if (selectedTechId === id) {
      setSelectedTechId(null);
      return;
    }

    setSelectedTechId(id);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        scrollToTarget("#technology-analysis", {
          offset: 96,
          duration: 0.85,
          ease: "power2.out",
          updateHash: false,
        });
      });
    });
  };

  // Handle group filter change
  const handleGroupChange = (newGroupId: string) => {
    setActiveGroupId(newGroupId);

    if (newGroupId === "all") {
      setSelectedTechId(null);
      return;
    }

    const groupDef = STACK_GROUPS.find((g) => g.id === newGroupId);
    if (!groupDef) return;

    const currentTech = allResolvedTechnologies.find(
      (t) => t.id === selectedTechId
    );
    const currentBelongs =
      currentTech && groupDef.sourceCategoryIds.includes(currentTech.categoryId);

    if (!currentBelongs) {
      const firstTech = allResolvedTechnologies.find((t) =>
        groupDef.sourceCategoryIds.includes(t.categoryId)
      );
      if (firstTech) {
        setSelectedTechId(firstTech.id);
      }
    }
  };

  // Synchronized related technology selection handler
  const handleSelectRelatedByName = (techName: string) => {
    const found = allResolvedTechnologies.find(
      (t) => t.name.toLowerCase() === techName.toLowerCase()
    );
    if (found) {
      setSelectedTechId(found.id);
      const targetGroupId = findGroupForCategory(found.categoryId);
      if (activeGroupId !== "all" && targetGroupId !== activeGroupId) {
        setActiveGroupId(targetGroupId);
      }
    }
  };

  const displayedGroups = useMemo(() => {
    if (activeGroupId === "all") {
      return groupedStack;
    }
    return groupedStack.filter((g) => g.id === activeGroupId);
  }, [groupedStack, activeGroupId]);

  const displayedSkills = useMemo(
    () => displayedGroups.flatMap((g) => g.skills),
    [displayedGroups]
  );

  const totalSkillCount = useMemo(
    () => groupedStack.reduce((sum, g) => sum + g.skills.length, 0),
    [groupedStack]
  );

  const groupFilters = useMemo(() => {
    return [
      { id: "all", title: "All", count: totalSkillCount },
      ...groupedStack.map((g) => ({
        id: g.id,
        title: g.title,
        count: g.skills.length,
      })),
    ];
  }, [groupedStack, totalSkillCount]);

  const activeFilter =
    groupFilters.find((f) => f.id === activeGroupId) || groupFilters[0];

  const bottomSheetOptions: BottomSheetOption[] = useMemo(() => {
    return groupFilters.map((f) => ({
      id: f.id,
      label: f.title,
      count: f.count,
    }));
  }, [groupFilters]);

  return (
    <section
      id="stack"
      className="py-[64px] min-[901px]:py-[92px] border-b border-[var(--line)]"
    >
      <Container size="reference">
        {/* Reference Eyebrow, Heading & Lead */}
        <div className="mb-8 min-[901px]:mb-10">
          <span className="block font-mono font-medium text-[12px] tracking-[0.14em] uppercase text-[var(--acc)]">
            Stack
          </span>
          <h2 className="text-[clamp(30px,5vw,50px)] font-bold leading-[1.1] tracking-[-0.03em] mt-[10px] mb-[14px] text-[var(--text)]">
            The tools I{" "}
            <em className="not-italic text-[var(--acc)]">work with.</em>
          </h2>
          <p className="text-[var(--sec)] max-w-[640px] leading-[1.6]">
            {totalSkillCount} verified technologies across 6 engineering groups.
            Select any tile to inspect project evidence and related tools.
          </p>
        </div>

        {/* Mobile Filter Trigger (<= 900px) */}
        <div className="min-[901px]:hidden mb-6">
          <button
            type="button"
            onClick={() => setIsFilterSheetOpen(true)}
            className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[var(--surf)] border border-[var(--line)] text-[14px] font-medium text-[var(--text)] hover:border-[var(--acc)] transition-colors cursor-pointer min-h-[44px]"
            aria-label="Filter stack by group"
            aria-haspopup="dialog"
            aria-expanded={isFilterSheetOpen}
          >
            <Filter className="w-4 h-4 text-[var(--sec)] shrink-0" strokeWidth={1.75} aria-hidden="true" />
            <span>{activeFilter.title}</span>
            <span className="font-mono text-[12px] text-[var(--sec)]">
              ({activeFilter.count})
            </span>
            <ChevronDown className="w-4 h-4 text-[var(--sec)] shrink-0" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* Desktop Pill Filter Tabs (> 900px) */}
        <div
          role="tablist"
          aria-label="Filter stack by engineering group"
          className="hidden min-[901px]:flex flex-wrap gap-2 mb-6"
        >
          {groupFilters.map((filter) => {
            const isActive = activeGroupId === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                data-filter-id={filter.id}
                onClick={() => handleGroupChange(filter.id)}
                className={`inline-flex items-center gap-1.5 font-mono text-[13px] px-[14px] py-[8px] rounded-full border cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] ${
                  isActive
                    ? "bg-[var(--text)] text-[var(--bg)] border-[var(--text)] font-medium"
                    : "bg-transparent text-[var(--sec)] border-[var(--line)] hover:text-[var(--text)] hover:border-[var(--acc)]"
                }`}
              >
                <span>{filter.title}</span>
                <span
                  className={`text-[11px] tabular-nums ${
                    isActive ? "opacity-80" : "opacity-65"
                  }`}
                >
                  {filter.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Mobile Bottom Sheet Filter Dialog */}
        <BottomSheet
          isOpen={isFilterSheetOpen}
          onClose={() => setIsFilterSheetOpen(false)}
          title="Select Stack Group"
          description="Filter proficiencies by engineering domain"
          options={bottomSheetOptions}
          selectedId={activeGroupId}
          onSelect={(id) => handleGroupChange(id)}
        />

        {/* Reference Technology Tile Grid */}
        <div className="grid gap-[12px] grid-cols-[repeat(auto-fill,minmax(128px,1fr))] max-[900px]:grid-cols-3 max-[520px]:grid-cols-2">
          {displayedSkills.map((skill) => {
            const resolved = allResolvedTechnologies.find(
              (t) => t.name === skill.name
            );
            const isSelected = resolved?.id === selectedTechId;
            const isCore = skill.level === "Core";

            return (
              <button
                key={skill.name}
                type="button"
                data-skill-tile
                data-skill-name={skill.name}
                aria-pressed={isSelected}
                onClick={() => resolved && handleSelectTech(resolved.id)}
                className={`group flex flex-col items-center justify-between gap-2.5 px-2.5 py-5 rounded-[18px] border text-center cursor-pointer transition-all duration-200 hover:-translate-y-1 motion-reduce:transform-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] ${
                  isSelected
                    ? "bg-[var(--soft)] border-[var(--acc)]"
                    : "bg-[var(--surf)] border-[var(--line)] hover:border-[var(--acc)]"
                }`}
              >
                <div
                  className={`w-[44px] h-[44px] rounded-[12px] grid place-items-center border transition-colors ${
                    isSelected
                      ? "bg-[var(--acc)] text-[var(--acc-ink)] border-[var(--acc)]"
                      : "bg-[var(--surf-2)] text-[var(--text)] border-[var(--line)] group-hover:border-[var(--acc)]/40"
                  }`}
                >
                  <TechLogo name={skill.name} className="w-6 h-6" />
                </div>

                <span className="text-[13px] font-medium text-[var(--text)] leading-snug">
                  {skill.name}
                </span>

                {skill.level && (
                  <span
                    className={`font-mono text-[10px] px-2 py-0.5 rounded-full ${
                      isCore
                        ? "bg-[var(--soft)] text-[var(--acc)] border border-[var(--acc)]/25"
                        : "bg-[var(--surf-2)] text-[var(--sec)] border border-[var(--line)]"
                    }`}
                  >
                    {skill.level}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Preserved TechnologyInfoPanel & Related-Technology Navigation */}
        <div className="mt-8" id="technology-analysis">
          <TechnologyInfoPanel
            selectedTech={selectedTech}
            onSelectRelated={handleSelectRelatedByName}
            onClose={() => setSelectedTechId(null)}
          />
        </div>
      </Container>
    </section>
  );
}
