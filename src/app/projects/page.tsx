import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { ProjectsArchiveClient } from "@/components/projects/ProjectsArchiveClient";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Full-stack web applications, AI & NLP solutions, and authentication systems by Anji Reddy Ambati.",
};

export default function ProjectsArchivePage() {
  return (
    <SectionContainer surface="ivory" withGrid className="min-h-[75vh]">
      <div className="mb-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-wider text-muted transition-colors hover:text-electric"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>

        <h1 className="type-h1 mt-5 text-navy">Project Case Studies</h1>
        <p className="type-lead mt-4 max-w-2xl text-muted">
          Explore full-stack web platforms, AI-powered speech and semantic search
          systems, and security monitoring projects.
        </p>
      </div>

      <ProjectsArchiveClient />
    </SectionContainer>
  );
}
