"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { projectsData } from "@/data/projects";
import type { ProjectFilterGroup } from "@/types/portfolio";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { cn } from "@/lib/utils";

const FILTER_GROUPS: ProjectFilterGroup[] = [
  "All",
  "Full Stack",
  "AI & NLP",
  "Backend & Auth",
  "Security",
];

export function ProjectsArchiveClient() {
  const [selectedGroup, setSelectedGroup] = useState<ProjectFilterGroup>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return projectsData.filter((project) => {
      const matchesGroup =
        selectedGroup === "All" || project.filterGroups.includes(selectedGroup);
      if (!matchesGroup) return false;

      if (!normalizedQuery) return true;
      return (
        project.title.toLowerCase().includes(normalizedQuery) ||
        (project.subtitle?.toLowerCase().includes(normalizedQuery) ?? false) ||
        project.shortDescription.toLowerCase().includes(normalizedQuery) ||
        project.techStack.some((t) => t.toLowerCase().includes(normalizedQuery)) ||
        project.categories.some((c) => c.toLowerCase().includes(normalizedQuery))
      );
    });
  }, [selectedGroup, query]);

  return (
    <div>
      <div className="mb-10 flex flex-col gap-4 border-b border-hairline pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Filter archive by category"
          className="flex flex-wrap gap-2"
        >
          {FILTER_GROUPS.map((group) => {
            const active = selectedGroup === group;
            return (
              <button
                key={group}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedGroup(group)}
                className={cn(
                  "rounded-full border px-4 py-2 font-mono text-xs font-medium transition-colors cursor-pointer",
                  active
                    ? "border-navy bg-navy text-ink-inverse"
                    : "border-hairline bg-surface text-muted hover:border-electric/50 hover:text-navy"
                )}
              >
                {group}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter by keyword or stack..."
            aria-label="Search projects"
            className="h-10 w-full rounded-full border border-hairline bg-surface pl-10 pr-4 text-sm text-navy placeholder:text-muted focus:border-electric focus:outline-none"
          />
        </div>
      </div>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((project) => (
            <ProjectCard key={project.slug} project={project} variant="standard" />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-hairline bg-surface p-12 text-center">
          <p className="font-display text-lg font-semibold text-navy">
            No matching projects
          </p>
          <p className="mt-2 text-sm text-muted">
            Adjust your category selection or search query.
          </p>
        </div>
      )}
    </div>
  );
}
