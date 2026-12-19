import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SectionContainer } from "@/components/ui/SectionContainer";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <SectionContainer surface="ivory" withGrid className="py-24 sm:py-32">
      <div className="mx-auto max-w-xl text-center">
        <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-electric">
          404 {"//"} Route Not Found
        </p>
        <h1 className="type-h1 mt-4 text-navy">Page unavailable</h1>
        <p className="mt-4 text-base leading-relaxed text-muted">
          The requested page or case study slug does not exist in the current
          portfolio dataset.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" variant="primary" size="md">
            <ArrowLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Return Home</span>
          </ButtonLink>
          <Link
            href="/projects"
            className="inline-flex h-11 items-center rounded-full border border-hairline bg-surface px-5 text-sm font-medium text-navy transition-colors hover:border-electric hover:text-electric"
          >
            View Case Studies
          </Link>
        </div>
      </div>
    </SectionContainer>
  );
}
