import { profileData } from "@/data/profile";
import { SectionContainer, SectionHeader } from "@/components/ui/SectionContainer";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/animations/MotionPrimitives";

export function AboutSection() {
  const { about } = profileData;

  return (
    <SectionContainer id="about" surface="ivory" withTopBorder>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
        {/* Left Sticky Column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <SectionHeader
                eyebrow={about.eyebrow}
                title={about.heading}
                className="mb-8"
              />

              <dl className="divide-y divide-hairline rounded-2xl border border-hairline bg-surface px-5">
                {about.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <dt className="font-mono text-xs uppercase tracking-wider text-muted">
                      {item.label}
                    </dt>
                    <dd className="text-right text-sm font-medium text-navy">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>

        {/* Right Editorial Narrative + Pillars */}
        <div className="lg:col-span-7">
          <Reveal delay={0.08}>
            <p className="type-lead font-medium text-navy">{about.lead}</p>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              {about.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <StaggerGrid className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
            {about.pillars.map((pillar) => (
              <StaggerItem key={pillar.id}>
                <Card surface="elevated" interactive className="flex h-full flex-col p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-xs font-medium text-electric">
                      {pillar.index}
                    </span>
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-mint"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display text-base font-semibold text-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {pillar.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {pillar.tags.map((tag) => (
                      <Tag key={tag} tone="neutral">
                        {tag}
                      </Tag>
                    ))}
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </div>
    </SectionContainer>
  );
}
