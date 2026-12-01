"use client";

import React, { useState, useMemo } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card } from "@/components/ui/Card";
import { TechLogo } from "@/components/ui/TechLogo";
import { SkillCategory, ResolvedTechnology, SkillItem } from "@/types/skill";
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
    description: "Core programming and query languages used across backend logic and web systems",
    sourceCategoryIds: ["languages"],
  },
  {
    id: "frontend",
    title: "Frontend",
    description: "Component-driven UI frameworks, styling, state management, and motion",
    sourceCategoryIds: ["frontend"],
  },
  {
    id: "backend",
    title: "Backend",
    description: "Server-side runtimes, APIs, real-time channels, and defensive security",
    sourceCategoryIds: ["backend", "security"],
  },
  {
    id: "databases",
    title: "Database & ORM",
    description: "Relational and document databases paired with schema-first ORMs",
    sourceCategoryIds: ["databases"],
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    description: "Cloud storage, hosting, reverse proxies, containers, and version control",
    sourceCategoryIds: ["cloud", "devops"],
  },
  {
    id: "tools-testing",
    title: "Tools & Testing",
    description: "Automated test suites, API tooling, and computer science fundamentals",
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

interface GroupCardProps {
  group: ResolvedStackGroup;
  selectedTechId: string | null;
  onSelectTech: (id: string) => void;
  allResolvedTechnologies: ResolvedTechnology[];
  isSideBySide?: boolean;
}

function GroupCard({
  group,
  selectedTechId,
  onSelectTech,
  allResolvedTechnologies,
  isSideBySide = false,
}: GroupCardProps) {
  return (
    <Card
      className={`p-6 bg-[var(--bg-surface)] hover:border-[var(--border-strong)] transition-colors flex flex-col justify-between rounded-2xl ${
        isSideBySide ? "border-[var(--border-strong)]" : ""
      }`}
    >
      <div>
        {/* Group Card Header */}
        <div className="pb-3 border-b border-[var(--border-subtle)]">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-medium text-[var(--text-primary)]">
              {group.title}
            </h3>
            <span className="text-xs font-mono tabular-nums text-[var(--mute)] shrink-0">
              {group.skills.length}
            </span>
          </div>
          <p className="text-xs text-[var(--text-tertiary)] mt-1.5 leading-relaxed">
            {group.description}
          </p>
        </div>

        {/* Skill Chips with Authentic Brand Logos */}
        <div className="flex flex-wrap gap-x-2 gap-y-3 pt-4">
          {group.skills.map((skill) => {
            const resolved = allResolvedTechnologies.find(
              (t) => t.name === skill.name
            );
            const isSelected = resolved?.id === selectedTechId;
            const isCore = skill.level === "Core";
            const isLearning = skill.level === "Learning";

            return (
              <button
                key={skill.name}
                type="button"
                onClick={() => resolved && onSelectTech(resolved.id)}
                className={`relative inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-mono transition-colors border cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] after:absolute after:-inset-y-1 after:-inset-x-0 after:content-[''] ${
                  isSelected
                    ? "bg-[var(--acc)] text-[var(--acc-ink)] border-[var(--acc)] font-medium"
                    : isCore
                    ? "bg-[var(--acc-muted)] text-[var(--acc-text)] border-[var(--acc)]/25 hover:border-[var(--acc)] font-medium"
                    : isLearning
                    ? "bg-[var(--badge-learning-bg)] text-[var(--badge-learning-fg)] border-[var(--badge-learning-border)] hover:border-[var(--badge-learning-fg)]/50"
                    : "bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                }`}
              >
                <TechLogo
                  name={skill.name}
                  className={`w-4 h-4 shrink-0 ${
                    isSelected
                      ? "text-[var(--acc-ink)]"
                      : isCore
                      ? "text-[var(--acc-text)]"
                      : "text-[var(--mute)]"
                  }`}
                />
                <span>{skill.name}</span>
                {skill.level && (
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded font-medium ${
                      isSelected
                        ? "bg-black/15 text-[var(--acc-ink)]"
                        : isCore
                        ? "bg-[var(--acc)] text-[var(--acc-ink)]"
                        : isLearning
                        ? "bg-[var(--badge-learning-fg)]/15 text-[var(--badge-learning-fg)]"
                        : "text-[var(--text-tertiary)] bg-[var(--bg-surface-subtle)]"
                    }`}
                  >
                    {skill.level}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </Card>
  );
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

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        scrollToTarget("#technology-details", {
          offset: 96,
          duration: 0.85,
          ease: "power2.out",
          updateHash: false,
        });
      });
    });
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
    <section id="stack" className="py-20 sm:py-24 border-b border-[var(--border-subtle)]">
      <Container size="wide">
        <div className="mb-10 max-w-3xl">
          <SectionHeading badge="Stack" title="" className="mb-0" />
          <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.06] text-[var(--text-primary)] mb-3">
            An honest look at what I{" "}
            <em className="serif text-[var(--acc-text)] not-italic">use</em>.
          </h2>
          <p className="text-base text-[var(--text-secondary)] leading-relaxed">
            Verified proficiencies across 6 engineering groups. Select any technology to inspect project evidence.
          </p>
        </div>

        {/* Mobile Filter Trigger (Below sm) */}
        <div className="sm:hidden mb-6">
          <button
            type="button"
            onClick={() => setIsFilterSheetOpen(true)}
            className="w-full flex items-center justify-between px-4 py-3 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer min-h-[48px]"
            aria-label="Filter stack by group"
            aria-haspopup="dialog"
            aria-expanded={isFilterSheetOpen}
          >
            <div className="flex items-center gap-2 min-w-0 pr-2">
              <Filter className="w-4 h-4 text-[var(--mute)] shrink-0" strokeWidth={1.5} />
              <span className="text-xs text-[var(--text-tertiary)] shrink-0">
                Group:
              </span>
              <span className="font-medium text-xs text-[var(--text-primary)] truncate">
                {activeFilter.title}
              </span>
              <span className="text-[11px] px-1.5 py-0.5 rounded font-mono tabular-nums bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)] shrink-0">
                {activeFilter.count}
              </span>
            </div>
            <ChevronDown className="w-4 h-4 text-[var(--text-tertiary)] shrink-0" strokeWidth={1.5} />
          </button>
        </div>

        {/* Desktop Category Filter Navigation (sm and Above) */}
        <div className="hidden sm:block w-full mb-8 border-b border-[var(--border-subtle)]">
          <div className="w-full flex items-center gap-2 pb-3 sm:flex-wrap">
            {groupFilters.map((filter) => {
              const isActive = activeGroupId === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => handleGroupChange(filter.id)}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 min-h-[36px] rounded-lg text-xs font-mono shrink-0 whitespace-nowrap cursor-pointer transition-colors border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] ${
                    isActive
                      ? "bg-[var(--acc)] text-[var(--acc-ink)] border-[var(--acc)] font-medium"
                      : "bg-[var(--bg-surface-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <span>{filter.title}</span>
                  <span
                    className={`text-[11px] tabular-nums px-1.5 py-0.5 rounded ${
                      isActive
                        ? "bg-black/15 text-[var(--acc-ink)] font-medium"
                        : "bg-[var(--bg-surface-subtle)] text-[var(--text-tertiary)]"
                    }`}
                  >
                    {filter.count}
                  </span>
                </button>
              );
            })}
          </div>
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

        {/* Dynamic Layout: All 6 Groups Grid vs Single Group Side-by-Side */}
        {activeGroupId === "all" ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-stretch">
              {displayedGroups.map((group) => (
                <GroupCard
                  key={group.id}
                  group={group}
                  selectedTechId={selectedTechId}
                  onSelectTech={handleSelectTech}
                  allResolvedTechnologies={allResolvedTechnologies}
                />
              ))}
            </div>

            <div className="mt-8" id="technology-analysis">
              <TechnologyInfoPanel
                selectedTech={selectedTech}
                onSelectRelated={handleSelectRelatedByName}
                onClose={() => setSelectedTechId(null)}
              />
            </div>
          </>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-5 w-full">
              {displayedGroups.map((group) => (
                <GroupCard
                  key={group.id}
                  group={group}
                  selectedTechId={selectedTechId}
                  onSelectTech={handleSelectTech}
                  allResolvedTechnologies={allResolvedTechnologies}
                  isSideBySide
                />
              ))}
            </div>

            <div className="lg:col-span-7 w-full" id="technology-analysis">
              <TechnologyInfoPanel
                selectedTech={selectedTech}
                onSelectRelated={handleSelectRelatedByName}
                onClose={() => {
                  setSelectedTechId(null);
                  setActiveGroupId("all");
                }}
                isSideBySide
              />
            </div>
          </div>
        )}

        {/* Proficiency Legend */}
        <p className="mt-6 text-xs font-mono text-[var(--text-tertiary)] flex flex-wrap items-center gap-2">
          <span className="px-2 py-0.5 rounded bg-[var(--acc)] text-[var(--acc-ink)] font-medium">
            Core
          </span>
          <span>
            Daily production focus. Other badges reflect Proficient, Familiar, or Learning stages.
          </span>
        </p>
      </Container>
    </section>
  );
}
