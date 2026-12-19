"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { navItems } from "@/data/navigation";
import { profileData } from "@/data/profile";
import { cn } from "@/lib/utils";
import { EDITORIAL_EASE } from "@/components/animations/MotionPrimitives";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isProjectsRoute = pathname.startsWith("/projects");

  const [activeSection, setActiveSection] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;

    const sectionIds = [
      "hero",
      ...navItems.map((item) => item.sectionId).filter((id): id is string => Boolean(id)),
    ];

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-28% 0px -58% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-200",
        scrolled
          ? "border-b border-hairline bg-ivory/90 backdrop-blur-md"
          : "border-b border-transparent bg-ivory/75 backdrop-blur-sm"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[78rem] items-center justify-between px-5 sm:h-[4.25rem] sm:px-8 lg:px-10">
        {/* Brand Placeholder */}
        <Link
          href="/"
          className="group inline-flex items-center gap-3 rounded-lg py-1 focus-visible:outline-offset-4"
          aria-label={`${profileData.brandTitle} — Home`}
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-navy font-mono text-xs font-semibold tracking-wider text-ink-inverse transition-colors group-hover:bg-electric">
            {profileData.brandMark}
          </span>
          <span className="font-display text-sm font-semibold tracking-tight text-navy sm:text-[0.9375rem]">
            {profileData.brandTitle}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive =
              (isHome && item.sectionId && activeSection === item.sectionId) ||
              (isProjectsRoute && item.sectionId === "projects");

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "text-electric"
                    : "text-muted hover:text-navy"
                )}
              >
                {item.label}
                {isActive && (
                  <span
                    className="absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-electric"
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Utility CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/projects"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 font-mono text-xs font-medium transition-colors",
              isProjectsRoute
                ? "border-electric bg-electric text-white"
                : "border-hairline bg-surface text-navy hover:border-electric hover:text-electric"
            )}
          >
            <span>Case Studies</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-surface text-navy transition-colors hover:border-electric hover:text-electric md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="overflow-hidden border-t border-hairline bg-ivory md:hidden"
          >
            <div className="mx-auto flex max-w-[78rem] flex-col gap-1 px-5 py-4 sm:px-8">
              {navItems.map((item) => {
                const isActive =
                  (isHome && item.sectionId && activeSection === item.sectionId) ||
                  (isProjectsRoute && item.sectionId === "projects");

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex min-h-11 items-center justify-between rounded-xl px-3.5 py-2.5 text-base font-medium transition-colors",
                      isActive
                        ? "bg-electric/10 text-electric"
                        : "text-navy hover:bg-surface"
                    )}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-electric"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}

              <div className="mt-2 border-t border-hairline pt-3">
                <Link
                  href="/projects"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-11 items-center justify-between rounded-xl bg-navy px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-ink-inverse"
                >
                  <span>All Project Case Studies</span>
                  <ArrowUpRight className="h-4 w-4 text-mint" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
