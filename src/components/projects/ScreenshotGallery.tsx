"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import type { ProjectScreenshot } from "@/types/portfolio";

export function ScreenshotGallery({
  screenshots,
}: {
  screenshots: ProjectScreenshot[];
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % screenshots.length
        );
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + screenshots.length) % screenshots.length
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, screenshots.length]);

  if (screenshots.length === 0) return null;

  const activeShot = activeIndex !== null ? screenshots[activeIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {screenshots.map((shot, idx) => (
          <figure
            key={shot.src}
            className="group overflow-hidden rounded-2xl border border-hairline bg-surface"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="relative block aspect-[16/10] w-full cursor-pointer bg-ivory-elevated text-left focus-visible:outline-offset-2"
              aria-label={`Inspect ${shot.caption} in full view`}
            >
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.02]"
              />
              <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-surface/90 text-navy opacity-0 shadow-xs transition-opacity group-hover:opacity-100">
                <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              </span>
            </button>
            <figcaption className="flex items-center justify-between border-t border-hairline px-5 py-3 font-mono text-xs text-muted">
              <span>{shot.caption}</span>
              <span>
                {String(idx + 1).padStart(2, "0")} /{" "}
                {String(screenshots.length).padStart(2, "0")}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Accessible Lightbox Modal */}
      {activeShot && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeShot.alt}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-navy/92 p-4 backdrop-blur-sm sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative flex w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-hairline-dark bg-navy-elevated shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-hairline-dark px-5 py-3.5">
              <p className="font-mono text-xs text-ink-inverse">
                {activeShot.caption} ({activeIndex + 1} / {screenshots.length})
              </p>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close image preview"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-hairline-dark text-ink-inverse hover:border-mint hover:text-mint"
              >
                <X className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>

            <div className="relative h-[65vh] w-full bg-navy sm:h-[74vh]">
              <Image
                src={activeShot.src}
                alt={activeShot.alt}
                fill
                sizes="95vw"
                className="object-contain p-3 sm:p-6"
              />
            </div>

            {screenshots.length > 1 && (
              <div className="flex items-center justify-between border-t border-hairline-dark px-5 py-3">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + screenshots.length) % screenshots.length
                    )
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-hairline-dark px-4 py-1.5 font-mono text-xs text-ink-inverse hover:border-mint hover:text-mint"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % screenshots.length)
                  }
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-hairline-dark px-4 py-1.5 font-mono text-xs text-ink-inverse hover:border-mint hover:text-mint"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
