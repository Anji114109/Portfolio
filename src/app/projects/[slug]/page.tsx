import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projectsData } from "@/data/projects";
import { CaseStudyView } from "@/components/projects/CaseStudyView";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projectsData.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: project.title,
    description: project.shortDescription,
  };
}

function CaseStudyFallback() {
  return (
    <div className="bg-ivory pb-20 pt-10 sm:pt-14 lg:pb-28">
      <div className="mx-auto max-w-[78rem] px-5 sm:px-8 lg:px-10">
        <div className="h-4 w-28 animate-pulse rounded bg-hairline" />
        <div className="mt-8 h-12 w-3/4 animate-pulse rounded-xl bg-hairline" />
        <div className="mt-4 h-6 w-1/2 animate-pulse rounded-lg bg-hairline" />
        <div className="mt-10 h-24 w-full animate-pulse rounded-2xl bg-surface border border-hairline" />
      </div>
    </div>
  );
}

async function ProjectDetailContent({ params }: ProjectPageProps) {
  const { slug } = await params;
  const index = projectsData.findIndex((item) => item.slug === slug);

  if (index === -1) {
    notFound();
  }

  const project = projectsData[index];
  const previousProject = index > 0 ? projectsData[index - 1] : undefined;
  const nextProject =
    index < projectsData.length - 1 ? projectsData[index + 1] : undefined;

  return (
    <CaseStudyView
      project={project}
      previousProject={previousProject}
      nextProject={nextProject}
    />
  );
}

export default function ProjectDetailPage({ params }: ProjectPageProps) {
  return (
    <Suspense fallback={<CaseStudyFallback />}>
      <ProjectDetailContent params={params} />
    </Suspense>
  );
}
