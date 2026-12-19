import { skillCategories } from "@/data/skills";
import { SectionContainer, SectionHeader } from "@/components/ui/SectionContainer";
import { Card } from "@/components/ui/Card";
import { SkillIcon } from "@/components/ui/IconMap";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/animations/MotionPrimitives";

export function SkillsSection() {
  return (
    <SectionContainer id="skills" surface="navy" withGrid>
      <Reveal>
        <SectionHeader
          eyebrow="02 / Technical Skills"
          title="Languages, web frameworks, and machine learning tools."
          description="Core technologies used across full-stack MERN applications, backend APIs, data preprocessing, and applied AI workflows."
          tone="dark"
        />
      </Reveal>

      <StaggerGrid className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillCategories.map((category) => (
          <StaggerItem key={category.id}>
            <Card surface="dark" className="flex h-full flex-col p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-mint">
                    {category.index}
                  </span>
                  <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-ink-inverse">
                    {category.title}
                  </h3>
                </div>

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-hairline-dark bg-white/5 text-mint">
                  <SkillIcon name={category.icon} className="h-4 w-4" />
                </div>
              </div>

              {category.description && (
                <p className="mt-2.5 text-xs leading-relaxed text-muted-inverse">
                  {category.description}
                </p>
              )}

              <ul className="mt-5 flex flex-col gap-2">
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="group flex items-center gap-3 rounded-xl border border-hairline-dark bg-navy/65 px-3 py-2.5 transition-colors duration-200 hover:border-electric/65 hover:bg-navy"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-electric/15 text-electric transition-colors group-hover:bg-electric group-hover:text-white">
                      <SkillIcon name={item.icon} className="h-3.5 w-3.5" />
                    </span>
                    <span className="text-sm font-medium text-ink-inverse">
                      {item.name}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </StaggerItem>
        ))}
      </StaggerGrid>
    </SectionContainer>
  );
}
