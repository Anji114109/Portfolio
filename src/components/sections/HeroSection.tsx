"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Download, MapPin } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { profileData } from "@/data/profile";
import { ButtonLink } from "@/components/ui/Button";
import { EDITORIAL_EASE } from "@/components/animations/MotionPrimitives";
import { cn } from "@/lib/utils";

const aspectRatioMap = {
  "4/5": "aspect-[4/5]",
  "3/4": "aspect-[3/4]",
  "1/1": "aspect-square",
} as const;

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const [portraitSrc, setPortraitSrc] = useState(profileData.portrait.src);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 26]);

  const aspectClass =
    aspectRatioMap[profileData.portrait.aspectRatio ?? "4/5"];
  const isTransparent = profileData.portrait.mode === "transparent";

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative overflow-hidden bg-ivory pattern-grid-light py-14 sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-electric/[0.06] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/4 h-64 w-64 rounded-full bg-mint/[0.08] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-[78rem] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left Column: Editorial Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
          className="lg:col-span-7"
        >
          <div className="mb-6 flex flex-wrap items-center gap-3">
            {profileData.availabilityLabel && (
              <span className="inline-flex items-center gap-2 rounded-full border border-hairline bg-surface px-3.5 py-1.5 font-mono text-xs font-medium text-navy shadow-xs">
                <span
                  className="h-2 w-2 rounded-full bg-mint"
                  aria-hidden="true"
                />
                {profileData.availabilityLabel}
              </span>
            )}

            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
              <MapPin className="h-3.5 w-3.5 text-electric" strokeWidth={1.75} aria-hidden="true" />
              {profileData.locationLabel}
            </span>
          </div>

          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-electric sm:text-sm">
            {profileData.name}
          </p>

          <h1 className="type-hero text-navy">
            {profileData.heroHeadline}
          </h1>

          <p className="type-lead mt-6 max-w-2xl text-muted">
            {profileData.heroSubheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <ButtonLink href={profileData.primaryCtaHref} variant="primary" size="lg">
              <span>{profileData.primaryCtaLabel}</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </ButtonLink>

            <ButtonLink href={profileData.secondaryCtaHref} variant="secondary" size="lg">
              <span>{profileData.secondaryCtaLabel}</span>
            </ButtonLink>

            {profileData.resumeUrl && profileData.resumeLabel && (
              <ButtonLink
                href={profileData.resumeUrl}
                external
                variant="ghost"
                size="lg"
                className="text-muted hover:text-navy"
              >
                <Download className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>{profileData.resumeLabel}</span>
              </ButtonLink>
            )}
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-hairline pt-7 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Focus 01
              </dt>
              <dd className="mt-1 font-display text-sm font-semibold text-navy sm:text-base">
                Full Stack (MERN &amp; Web)
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Focus 02
              </dt>
              <dd className="mt-1 font-display text-sm font-semibold text-navy sm:text-base">
                AI &amp; Machine Learning
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                Focus 03
              </dt>
              <dd className="mt-1 font-display text-sm font-semibold text-navy sm:text-base">
                NLP &amp; Speech Applications
              </dd>
            </div>
          </dl>
        </motion.div>

        {/* Right Column: Adaptive Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, y: 22, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.12, ease: EDITORIAL_EASE }}
          style={{ y: portraitY }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto w-full max-w-[26rem] lg:ml-auto lg:mr-0">
            <div
              className="absolute -bottom-3.5 -right-3.5 left-3.5 top-3.5 rounded-3xl border border-electric/30 bg-electric/[0.04]"
              aria-hidden="true"
            />
            <div
              className="absolute -left-3 -top-3 h-10 w-10 rounded-tl-2xl border-l-2 border-t-2 border-mint"
              aria-hidden="true"
            />

            <div
              className={cn(
                "relative overflow-hidden rounded-3xl border border-hairline shadow-[0_24px_56px_-24px_rgba(16,29,53,0.22)]",
                aspectClass,
                isTransparent
                  ? "bg-gradient-to-b from-ivory-elevated via-surface to-hairline/40"
                  : "bg-surface"
              )}
            >
              <Image
                src={portraitSrc}
                alt={profileData.portrait.alt}
                fill
                priority
                sizes="(max-width: 768px) 90vw, (max-width: 1200px) 42vw, 420px"
                onError={() =>
                  setPortraitSrc("/images/placeholders/portrait-placeholder.svg")
                }
                className={cn(
                  "transition-opacity duration-500",
                  isTransparent
                    ? "object-contain object-bottom p-4"
                    : "object-cover object-top"
                )}
              />

              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-hairline/80 bg-ivory/90 px-4 py-2.5 backdrop-blur-sm">
                <span className="font-mono text-[11px] font-medium tracking-wider text-navy">
                  {profileData.name}
                </span>
                <span className="h-2 w-2 rounded-full bg-electric" aria-hidden="true" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
