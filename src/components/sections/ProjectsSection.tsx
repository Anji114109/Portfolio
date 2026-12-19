"use client";

import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { projectsData } from "@/data/projects";
import type { ProjectFilterGroup } from "@/types/portfolio";
import { SectionContainer, SectionHeader } from "@/components/ui/SectionContainer";
import { ButtonLink } from "@/components/ui/Button";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/animations/MotionPrimitives";
import { cn } from "@/lib/utils";

const FILTER_GROUPS: ProjectFilterGroup[] = [
  "All",
  "Full Stack",
  "AI & NLP",
  "Backend & Auth",
  "Security",
];

export function ProjectsSection() {
  const [activeGroup, setActiveGroup] = useState<ProjectFilterGroup>("All");

  const filteredProjects = useMemo(() => {
    if (activeGroup === "All") return projectsData;
    return projectsData.filter((project) =>
      project.filterGroups.includes(activeGroup)
    );
  }, [activeGroup]);

  return (
    <SectionContainer id="projects" surface="ivory">
      <Reveal>
        <SectionHeader
          eyebrow="03 / Projects"
          title="Selected applications across full-stack, AI, and security."
          description="Explore each project’s architecture, features, technology stack, and interface gallery."
          align="split"
          action={
            <ButtonLink href="/projects" variant="secondary" size="md">
              <span>All Case Studies</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </ButtonLink>
          }
        />
      </Reveal>

      {/* Category Filter Tabs */}
      <div
        role="tablist"
        aria-label="Filter projects by domain"
        className="mb-8 flex flex-wrap gap-2"
      >
        {FILTER_GROUPS.map((group) => {
          const isSelected = activeGroup === group;
          return (
            <button
              key={group}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveGroup(group)}
              className={cn(
                "rounded-full border px-4 py-2 font-mono text-xs font-medium transition-colors cursor-pointer",
                isSelected
                  ? "border-navy bg-navy text-ink-inverse"
                  : "border-hairline bg-surface text-muted hover:border-electric/50 hover:text-navy"
              )}
            >
              {group}
            </button>
          );
        })}
      </div>

      {/* Symmetrical Responsive Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {filteredProjects.map((project, idx) => (
          <Reveal key={project.slug} delay={(idx % 2) * 0.06}>
            <ProjectCard project={project} variant="standard" />
          </Reveal>
        ))}
      </div>
    </SectionContainer>
  );
}
