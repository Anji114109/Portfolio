import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Info,
  Layers,
  Lightbulb,
  ShieldAlert,
} from "lucide-react";
import type { Project } from "@/types/portfolio";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { GithubIcon } from "@/components/ui/IconMap";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { ScreenshotGallery } from "@/components/projects/ScreenshotGallery";

interface CaseStudyViewProps {
  project: Project;
  previousProject?: Project;
  nextProject?: Project;
}

export function CaseStudyView({
  project,
  previousProject,
  nextProject,
}: CaseStudyViewProps) {
  const isLogoMark = project.coverRole === "logo";

  return (
    <article className="bg-ivory pb-20 pt-10 sm:pt-14 lg:pb-28">
      <div className="mx-auto max-w-[78rem] px-5 sm:px-8 lg:px-10">
        {/* Breadcrumb Navigation */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-muted transition-colors hover:text-electric"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span>All Projects</span>
          </Link>

          <span className="font-mono text-xs text-muted">
            {project.category}
            {project.year ? ` · ${project.year}` : ""}
          </span>
        </div>

        {/* Case Study Header */}
        <header className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-8">
            <div className="mb-4 flex flex-wrap items-center gap-2">
              {project.categories.map((cat) => (
                <Tag key={cat} tone="electric">
                  {cat}
                </Tag>
              ))}
              {project.featured && <Tag tone="mint">Featured</Tag>}
            </div>

            <h1 className="type-h1 text-navy">{project.title}</h1>

            {project.subtitle && (
              <p className="mt-2 font-mono text-sm font-medium text-electric">
                {project.subtitle}
              </p>
            )}

            <p className="type-lead mt-5 max-w-3xl text-muted">
              {project.overview}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {project.githubUrl && (
                <ButtonLink href={project.githubUrl} variant="secondary" size="md">
                  <GithubIcon className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>View Repository</span>
                </ButtonLink>
              )}
              {project.liveUrl && (
                <ButtonLink href={project.liveUrl} variant="primary" size="md">
                  <ExternalLink className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Live Demo</span>
                </ButtonLink>
              )}
            </div>
          </div>

          {/* Project Mark / Visual Anchor */}
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <div className="relative aspect-square w-44 overflow-hidden rounded-3xl border border-hairline bg-surface p-2 shadow-[0_20px_48px_-24px_rgba(16,29,53,0.2)] sm:w-52">
              <Image
                src={project.coverImage}
                alt={project.coverAlt}
                fill
                priority
                sizes="220px"
                className={
                  isLogoMark
                    ? "object-cover object-center"
                    : "object-cover object-center"
                }
              />
            </div>
          </div>
        </header>

        {/* Technology Stack Strip */}
        <dl className="mt-10 rounded-2xl border border-hairline bg-surface p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <dt className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-muted">
              Technology Stack
            </dt>
            <dd className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <Tag key={tech} tone="neutral">
                  {tech}
                </Tag>
              ))}
            </dd>
          </div>
        </dl>

        {/* Optional Notes (Contribution Scope / Security / Repo Status) */}
        {(project.contributionNote ||
          project.securityNote ||
          project.repositoryStatus) && (
          <div className="mt-6 space-y-3">
            {project.securityNote && (
              <div className="flex items-start gap-3 rounded-2xl border border-electric/30 bg-electric/[0.06] px-5 py-4 text-sm text-navy">
                <ShieldAlert
                  className="mt-0.5 h-4 w-4 shrink-0 text-electric"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <p>{project.securityNote}</p>
              </div>
            )}

            {(project.contributionNote || project.repositoryStatus) && (
              <div className="flex items-start gap-3 rounded-2xl border border-hairline bg-ivory-elevated px-5 py-4 text-sm text-muted">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-electric"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <p>{project.contributionNote ?? project.repositoryStatus}</p>
              </div>
            )}
          </div>
        )}

        {/* Problem Statement & Solution (when supplied) */}
        {(project.problemStatement || project.solution) && (
          <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {project.problemStatement && (
              <Card surface="light" className="p-7 sm:p-8">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-electric">
                  Problem Statement
                </p>
                <h2 className="type-h3 mt-2 text-navy">Challenge Addressed</h2>
                <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                  {project.problemStatement}
                </p>
              </Card>
            )}

            {project.solution && (
              <Card surface="dark" className="p-7 sm:p-8">
                <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-mint">
                  Solution
                </p>
                <h2 className="type-h3 mt-2 text-ink-inverse">System Approach</h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-inverse sm:text-base">
                  {project.solution}
                </p>
              </Card>
            )}
          </section>
        )}

        {/* Features & Implementation Details */}
        <section className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <Card
            surface="light"
            className={
              project.implementationDetails?.length
                ? "p-7 sm:p-8 lg:col-span-6"
                : "p-7 sm:p-8 lg:col-span-12"
            }
          >
            <div className="flex items-center gap-2">
              <CheckCircle2
                className="h-4 w-4 text-electric"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <h2 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-navy">
                Key Features
              </h2>
            </div>
            <ul className="mt-5 grid grid-cols-1 gap-3.5 text-sm leading-relaxed text-muted sm:grid-cols-2 sm:text-[0.9375rem]">
              {project.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-0.5 font-mono text-xs font-semibold text-electric">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </Card>

          {project.implementationDetails &&
            project.implementationDetails.length > 0 && (
              <Card surface="elevated" className="p-7 sm:p-8 lg:col-span-6">
                <div className="flex items-center gap-2">
                  <Cpu
                    className="h-4 w-4 text-electric"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <h2 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-navy">
                    Implementation Notes
                  </h2>
                </div>
                <ul className="mt-5 space-y-3.5 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                  {project.implementationDetails.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy"
                        aria-hidden="true"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            )}
        </section>

        {/* Architecture Diagram (only when explicitly defined) */}
        {project.architecture && (
          <section className="mt-12">
            <div className="mb-5 flex items-center gap-2.5">
              <Layers
                className="h-4 w-4 text-electric"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <h2 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-navy">
                System Architecture
              </h2>
            </div>

            <ArchitectureDiagram
              imageSrc={project.architecture.imageSrc}
              imageAlt={project.architecture.imageAlt}
              caption={project.architecture.caption}
              layers={project.architecture.layers}
            />
          </section>
        )}

        {/* Screenshots Gallery */}
        {project.screenshots.length > 0 && (
          <section className="mt-12">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-navy">
                Project Gallery ({project.screenshots.length})
              </h2>
              <p className="font-mono text-[11px] text-muted">
                Click any screenshot to inspect full screen
              </p>
            </div>
            <ScreenshotGallery screenshots={project.screenshots} />
          </section>
        )}

        {/* Challenges & Learnings (when supplied) */}
        {project.challengesAndLearnings &&
          project.challengesAndLearnings.length > 0 && (
            <section className="mt-12">
              <Card surface="light" className="p-7 sm:p-8">
                <div className="flex items-center gap-2">
                  <Lightbulb
                    className="h-4 w-4 text-electric"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <h2 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-navy">
                    Challenges &amp; Learnings
                  </h2>
                </div>

                <ul className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {project.challengesAndLearnings.map((item, idx) => (
                    <li
                      key={idx}
                      className="rounded-xl border border-hairline bg-ivory-elevated p-4 text-sm leading-relaxed text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </section>
          )}

        {/* Previous / Next Case Study Navigation */}
        <nav
          aria-label="Project pagination"
          className="mt-14 grid grid-cols-1 gap-4 border-t border-hairline pt-8 sm:grid-cols-2"
        >
          {previousProject ? (
            <Link
              href={`/projects/${previousProject.slug}`}
              className="group rounded-2xl border border-hairline bg-surface p-5 transition-colors hover:border-electric"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted group-hover:text-electric">
                <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                <span>Previous Project</span>
              </span>
              <p className="mt-2 font-display text-base font-semibold text-navy">
                {previousProject.title}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {nextProject && (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="group rounded-2xl border border-hairline bg-surface p-5 text-left transition-colors hover:border-electric sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted group-hover:text-electric">
                <span>Next Project</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <p className="mt-2 font-display text-base font-semibold text-navy">
                {nextProject.title}
              </p>
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}
