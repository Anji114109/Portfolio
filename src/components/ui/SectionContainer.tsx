import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionSurface = "ivory" | "elevated" | "navy";

const surfaceStyles: Record<SectionSurface, string> = {
  ivory: "bg-ivory text-ink",
  elevated: "bg-ivory-elevated text-ink",
  navy: "bg-navy text-ink-inverse",
};

export interface SectionContainerProps {
  id?: string;
  surface?: SectionSurface;
  withTopBorder?: boolean;
  withGrid?: boolean;
  className?: string;
  innerClassName?: string;
  children: ReactNode;
}

export function SectionContainer({
  id,
  surface = "ivory",
  withTopBorder = false,
  withGrid = false,
  className,
  innerClassName,
  children,
}: SectionContainerProps) {
  return (
    <section
      id={id}
      className={cn(
        "relative w-full py-16 sm:py-20 lg:py-28",
        surfaceStyles[surface],
        withTopBorder &&
          (surface === "navy"
            ? "border-t border-hairline-dark"
            : "border-t border-hairline"),
        withGrid &&
          (surface === "navy"
            ? "pattern-grid-dark"
            : "pattern-grid-light"),
        className
      )}
    >
      <div
        className={cn(
          "mx-auto w-full max-w-[78rem] px-5 sm:px-8 lg:px-10",
          innerClassName
        )}
      >
        {children}
      </div>
    </section>
  );
}

export interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: "light" | "dark";
  align?: "left" | "split";
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  tone = "light",
  align = "left",
  action,
  className,
}: SectionHeaderProps) {
  const isDark = tone === "dark";

  return (
    <div
      className={cn(
        "mb-10 sm:mb-14",
        align === "split"
          ? "flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          : "max-w-3xl",
        className
      )}
    >
      <div className="max-w-2xl">
        <p
          className={cn(
            "mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.16em]",
            isDark ? "text-mint" : "text-electric"
          )}
        >
          <span
            className={cn(
              "inline-block h-1.5 w-1.5 rounded-full",
              isDark ? "bg-mint" : "bg-electric"
            )}
            aria-hidden="true"
          />
          {eyebrow}
        </p>
        <h2
          className={cn(
            "type-h2",
            isDark ? "text-ink-inverse" : "text-navy"
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              "mt-4 text-base leading-relaxed sm:text-[1.0625rem]",
              isDark ? "text-muted-inverse" : "text-muted"
            )}
          >
            {description}
          </p>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
