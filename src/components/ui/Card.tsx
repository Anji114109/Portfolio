import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardSurface = "light" | "elevated" | "dark";

const surfaceClasses: Record<CardSurface, string> = {
  light: "bg-surface border border-hairline text-ink",
  elevated: "bg-ivory-elevated border border-hairline text-ink",
  dark: "bg-navy-elevated border border-hairline-dark text-ink-inverse",
};

export function Card({
  children,
  surface = "light",
  interactive = false,
  className,
}: {
  children: ReactNode;
  surface?: CardSurface;
  interactive?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl transition-all duration-300 ease-out",
        surfaceClasses[surface],
        interactive &&
          (surface === "dark"
            ? "hover:border-electric/60 hover:-translate-y-0.5"
            : "hover:border-electric/45 hover:shadow-[0_14px_34px_-18px_rgba(16,29,53,0.16)] hover:-translate-y-0.5"),
        className
      )}
    >
      {children}
    </div>
  );
}
