import Image from "next/image";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  Code2,
  FileText,
} from "lucide-react";
import { certificationsData, educationData } from "@/data/education";
import { achievementsData, codingProfilesData } from "@/data/achievements";
import { SectionContainer, SectionHeader } from "@/components/ui/SectionContainer";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { SocialIcon } from "@/components/ui/IconMap";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/animations/MotionPrimitives";

export function CredentialsSection() {
  return (
    <SectionContainer id="credentials" surface="ivory" withTopBorder>
      <Reveal>
        <SectionHeader
          eyebrow="05 / Education, Certifications & Recognition"
          title="Academic track, verified certifications, and coding profiles."
          description="Formal computer science education alongside technical certifications, badges, and event participation."
        />
      </Reveal>

      {/* Tier 1: Education + Certifications Split */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Education Panel */}
        <div className="lg:col-span-7">
          <div className="mb-4 flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-electric" strokeWidth={1.75} aria-hidden="true" />
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-navy">
              Education
            </h3>
          </div>

          <div className="space-y-4">
            {educationData.map((edu, idx) => (
              <Reveal key={edu.id} delay={idx * 0.05}>
                <Card surface="light" className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-xs font-medium text-electric">
                        {edu.duration}
                        {edu.location ? ` · ${edu.location}` : ""}
                      </p>
                      <h4 className="mt-1 font-display text-lg font-semibold text-navy">
                        {edu.degree}
                        {edu.field ? ` — ${edu.field}` : ""}
                      </h4>
                      <p className="mt-1 text-sm font-medium text-muted">
                        {edu.institution}
                      </p>
                    </div>

                    {edu.result && (
                      <Tag tone="mint" className="shrink-0">
                        {edu.result}
                      </Tag>
                    )}
                  </div>

                  {edu.details && edu.details.length > 0 && (
                    <ul className="mt-4 space-y-1.5 border-t border-hairline pt-4 text-sm leading-relaxed text-muted">
                      {edu.details.map((detail, dIdx) => (
                        <li key={dIdx} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint"
                            aria-hidden="true"
                          />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Card>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Certifications Panel */}
        <div className="lg:col-span-5">
          <div className="mb-4 flex items-center gap-2">
            <BadgeCheck className="h-4 w-4 text-electric" strokeWidth={1.75} aria-hidden="true" />
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-navy">
              Certifications
            </h3>
          </div>

          <div className="space-y-3.5">
            {certificationsData.map((cert, idx) => (
              <Reveal key={cert.id} delay={idx * 0.04}>
                <Card surface="elevated" interactive className="p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                        {cert.issuer}
                        {cert.date ? ` · ${cert.date}` : ""}
                      </p>
                      <h4 className="mt-1 font-display text-base font-semibold text-navy">
                        {cert.title}
                      </h4>
                    </div>

                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${cert.title} certificate PDF`}
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-hairline bg-surface px-3 py-1.5 font-mono text-[11px] font-medium text-navy transition-colors hover:border-electric hover:text-electric"
                      >
                        <FileText className="h-3.5 w-3.5 text-electric" strokeWidth={1.75} aria-hidden="true" />
                        <span>PDF</span>
                      </a>
                    )}
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Tier 2: Achievements */}
      <div className="mt-14">
        <div className="mb-4 flex items-center gap-2">
          <Award className="h-4 w-4 text-electric" strokeWidth={1.75} aria-hidden="true" />
          <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-navy">
            Achievements &amp; Participation
          </h3>
        </div>

        <StaggerGrid className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {achievementsData.map((ach) => (
            <StaggerItem key={ach.id}>
              <Card surface="light" interactive className="flex h-full flex-col overflow-hidden">
                {ach.proofUrl && (
                  <a
                    href={ach.proofUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative block aspect-[16/10] w-full border-b border-hairline bg-ivory-elevated"
                    aria-label={`View proof for ${ach.title}`}
                  >
                    <Image
                      src={ach.proofUrl}
                      alt={`${ach.title} proof`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-contain p-3 transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </a>
                )}

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      {ach.category && <Tag tone="electric">{ach.category}</Tag>}
                      {(ach.date || ach.issuer) && (
                        <span className="font-mono text-xs text-muted">
                          {ach.issuer ?? ach.date}
                        </span>
                      )}
                    </div>
                    <h4 className="mt-3.5 font-display text-base font-semibold text-navy">
                      {ach.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {ach.description}
                    </p>
                  </div>

                  {ach.proofUrl && (
                    <a
                      href={ach.proofUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex w-fit items-center gap-1.5 font-mono text-xs font-medium text-electric hover:text-electric-hover"
                    >
                      <span>View Proof</span>
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>

      {/* Tier 3: Coding Profiles */}
      <div className="mt-12">
        <div className="mb-4 flex items-center gap-2">
          <Code2 className="h-4 w-4 text-electric" strokeWidth={1.75} aria-hidden="true" />
          <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-navy">
            Coding Profiles
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {codingProfilesData.map((profile) => (
            <a
              key={profile.id}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-hairline bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-electric/50 hover:shadow-[0_14px_34px_-18px_rgba(16,29,53,0.16)]"
            >
              <div className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ivory-elevated text-navy transition-colors group-hover:bg-electric group-hover:text-white">
                  <SocialIcon name={profile.icon} className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-base font-semibold text-navy">
                    {profile.platform}
                  </p>
                  <p className="font-mono text-xs text-muted">
                    @{profile.username}
                  </p>
                </div>
              </div>

              <ArrowUpRight
                className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-electric"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
