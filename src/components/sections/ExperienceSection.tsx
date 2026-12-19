import Image from "next/image";
import { Building2, FileText, MapPin } from "lucide-react";
import { experienceData } from "@/data/experience";
import { SectionContainer, SectionHeader } from "@/components/ui/SectionContainer";
import { Reveal } from "@/components/animations/MotionPrimitives";

export function ExperienceSection() {
  return (
    <SectionContainer id="experience" surface="elevated" withTopBorder>
      <Reveal>
        <SectionHeader
          eyebrow="04 / Experience"
          title="Internships across full-stack engineering and machine learning."
          description="Hands-on industry and virtual internship experience covering MERN web development, Python data preprocessing, and applied ML."
        />
      </Reveal>

      <div className="relative space-y-6 md:space-y-8">
        {experienceData.map((entry, idx) => (
          <Reveal key={entry.id} delay={idx * 0.05}>
            <article className="group grid grid-cols-1 gap-6 rounded-2xl border border-hairline bg-surface p-6 transition-colors duration-300 hover:border-electric/45 sm:p-8 lg:grid-cols-12 lg:gap-10">
              {/* Left Metadata Column */}
              <div className="flex flex-col justify-between gap-4 lg:col-span-4 lg:border-r lg:border-hairline lg:pr-8">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-hairline bg-ivory-elevated text-navy">
                    {entry.logoSrc ? (
                      <Image
                        src={entry.logoSrc}
                        alt={entry.logoAlt ?? `${entry.organization} logo`}
                        width={44}
                        height={44}
                        className="h-full w-full object-contain p-1.5"
                      />
                    ) : (
                      <Building2
                        className="h-5 w-5 text-electric"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <div>
                    <p className="font-mono text-xs font-medium uppercase tracking-wider text-electric">
                      {entry.duration}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-navy">
                      {entry.organization}
                    </h3>
                    {entry.location && (
                      <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                        <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                        <span>{entry.location}</span>
                      </p>
                    )}
                  </div>
                </div>

                {entry.certificateUrl && (
                  <a
                    href={entry.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-2 rounded-full border border-hairline bg-ivory-elevated px-3.5 py-1.5 font-mono text-xs font-medium text-navy transition-colors hover:border-electric hover:text-electric"
                  >
                    <FileText className="h-3.5 w-3.5 text-electric" strokeWidth={1.75} aria-hidden="true" />
                    <span>{entry.certificateLabel ?? "View Certificate (PDF)"}</span>
                  </a>
                )}
              </div>

              {/* Right Content Column */}
              <div className="lg:col-span-8">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-2 w-2 rounded-full bg-electric"
                    aria-hidden="true"
                  />
                  <h4 className="type-h3 text-navy">{entry.role}</h4>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                  {entry.description}
                </p>

                {(entry.responsibilities?.length || entry.achievements?.length) && (
                  <div className="mt-6 grid grid-cols-1 gap-6 border-t border-hairline pt-5 sm:grid-cols-2">
                    {entry.responsibilities && entry.responsibilities.length > 0 && (
                      <div>
                        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-navy">
                          Responsibilities
                        </p>
                        <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-muted">
                          {entry.responsibilities.map((item, rIdx) => (
                            <li key={rIdx} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-navy/35"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {entry.achievements && entry.achievements.length > 0 && (
                      <div>
                        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-electric">
                          Key Outcomes
                        </p>
                        <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-muted">
                          {entry.achievements.map((item, aIdx) => (
                            <li key={aIdx} className="flex items-start gap-2.5">
                              <span
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-mint"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </SectionContainer>
  );
}
