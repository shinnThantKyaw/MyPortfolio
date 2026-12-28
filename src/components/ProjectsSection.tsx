"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS, type Project, type ProjectType } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { SectionHeading } from "./SectionHeading";

type FilterValue = "all" | ProjectType;

interface ProjectsSectionProps {
  onSelectProject: (project: Project) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<FilterValue>("all");

  const counts = useMemo(
    () => ({
      all: PROJECTS.length,
      team: PROJECTS.filter((p) => p.type === "team").length,
      solo: PROJECTS.filter((p) => p.type === "solo").length,
    }),
    []
  );

  const filtered = useMemo(() => {
    if (filter === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.type === filter);
  }, [filter]);

  const filters: { id: FilterValue; label: string; count: number }[] = [
    { id: "all", label: "All", count: counts.all },
    { id: "team", label: "Team", count: counts.team },
    { id: "solo", label: "Solo", count: counts.solo },
  ];

  return (
    <section id="projects" className="scroll-mt-24">
      <SectionHeading
        index="02"
        title="Selected Projects"
        subtitle="Click any project to open the full case study, screenshot gallery, and my specific contributions."
      />

      {/* Animated Filter Pill Bar */}
      <div
        role="tablist"
        aria-label="Filter projects by type"
        className="mb-6 inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1 shadow-xs"
      >
        {filters.map((tab) => {
          const isActive = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setFilter(tab.id)}
              className={`relative rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                isActive
                  ? "text-white dark:text-slate-950"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-[var(--accent)]"
                />
              )}
              <span className="relative z-10 flex items-center gap-1.5">
                {tab.label}
                <span
                  className={`font-mono text-[10px] ${
                    isActive
                      ? "text-white/85 dark:text-slate-900/80"
                      : "text-[var(--text-muted)]"
                  }`}
                >
                  {tab.count}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Project Cards Stack */}
      <div className="space-y-6">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onOpen={onSelectProject}
            />
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
