"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink, Images } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { GithubIcon } from "@/components/ui/IconMap";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  variant?: "featured" | "standard";
}

export function ProjectCard({
  project,
  variant = "standard",
}: ProjectCardProps) {
  const [imgSrc, setImgSrc] = useState(project.coverImage);
  const isFeatured = variant === "featured";
  const isLogoMark = project.coverRole === "logo";

  return (
    <Card
      surface="light"
      interactive
      className={cn(
        "group overflow-hidden",
        isFeatured ? "grid grid-cols-1 lg:grid-cols-12" : "flex h-full flex-col"
      )}
    >
      {/* Visual Preview Container */}
      <Link
        href={`/projects/${project.slug}`}
        className={cn(
          "relative flex items-center justify-center overflow-hidden bg-ivory-elevated pattern-grid-light",
          isFeatured
            ? "aspect-[16/10] lg:col-span-5 lg:aspect-auto lg:min-h-[21rem]"
            : "aspect-[16/10] w-full border-b border-hairline"
        )}
        aria-label={`View case study for ${project.title}`}
      >
        {isLogoMark ? (
          <div className="relative h-36 w-36 overflow-hidden rounded-2xl border border-hairline bg-surface p-2 shadow-[0_14px_34px_-16px_rgba(16,29,53,0.2)] transition-transform duration-500 ease-out group-hover:scale-[1.05] sm:h-40 sm:w-40">
            <Image
              src={imgSrc}
              alt={project.coverAlt}
              fill
              sizes="180px"
              onError={() => setImgSrc("/images/placeholders/project-01.svg")}
              className="object-cover object-center"
            />
          </div>
        ) : (
          <Image
            src={imgSrc}
            alt={project.coverAlt}
            fill
            sizes={
              isFeatured
                ? "(max-width: 1024px) 100vw, 45vw"
                : "(max-width: 768px) 100vw, 50vw"
            }
            onError={() => setImgSrc("/images/placeholders/project-01.svg")}
            className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        )}

        <div className="absolute left-4 top-4 flex flex-wrap items-center gap-1.5">
          <span className="rounded-full border border-hairline bg-ivory/92 px-3 py-1 font-mono text-[11px] font-medium text-navy backdrop-blur-sm">
            {project.categories[0] ?? project.category}
          </span>
          {project.featured && (
            <span className="rounded-full bg-electric px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-white">
              Featured
            </span>
          )}
        </div>

        {project.screenshots.length > 0 && (
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface/92 px-2.5 py-1 font-mono text-[10px] font-medium text-muted backdrop-blur-sm">
            <Images className="h-3 w-3 text-electric" strokeWidth={1.75} aria-hidden="true" />
            <span>{project.screenshots.length} views</span>
          </span>
        )}
      </Link>

      {/* Card Body */}
      <div
        className={cn(
          "flex flex-1 flex-col justify-between p-6 sm:p-7",
          isFeatured && "lg:col-span-7 lg:border-l lg:border-hairline lg:p-8"
        )}
      >
        <div>
          <h3 className="type-h3 text-navy transition-colors group-hover:text-electric">
            <Link href={`/projects/${project.slug}`} className="focus:outline-none">
              {project.title}
            </Link>
          </h3>

          {project.subtitle && (
            <p className="mt-1 font-mono text-xs text-electric">
              {project.subtitle}
            </p>
          )}

          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
            {project.shortDescription}
          </p>

          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.techStack.slice(0, isFeatured ? 7 : 5).map((tech) => (
              <Tag key={tech} tone="neutral">
                {tech}
              </Tag>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-electric transition-colors hover:text-electric-hover"
          >
            <span>View Project Details</span>
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>

          <div className="flex items-center gap-2">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} source code on GitHub`}
                className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-ivory-elevated px-3 py-1.5 font-mono text-xs font-medium text-navy transition-colors hover:border-electric hover:text-electric"
              >
                <GithubIcon className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>GitHub</span>
              </a>
            ) : (
              <span className="font-mono text-[11px] text-muted">
                Private / Demo Flow
              </span>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live demonstration`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-ivory-elevated text-navy transition-colors hover:border-electric hover:text-electric"
              >
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
