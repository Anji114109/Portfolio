import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type TagTone = "neutral" | "electric" | "mint" | "dark";

const toneClasses: Record<TagTone, string> = {
  neutral:
    "bg-ivory-elevated text-muted border-hairline",
  electric:
    "bg-electric/10 text-electric border-electric/25",
  mint:
    "bg-mint/15 text-navy border-mint/45",
  dark:
    "bg-white/6 text-ink-inverse/85 border-hairline-dark",
};

export function Tag({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: TagTone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium tracking-wide",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
