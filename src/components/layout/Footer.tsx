import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { navItems } from "@/data/navigation";
import { profileData } from "@/data/profile";
import { socialLinksData } from "@/data/social-links";
import { SocialIcon } from "@/components/ui/IconMap";

export function Footer() {
  return (
    <footer className="border-t border-hairline-dark bg-navy-deep text-ink-inverse">
      <div className="mx-auto max-w-[78rem] px-5 py-12 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-3 font-display text-base font-semibold tracking-tight text-ink-inverse"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-electric font-mono text-xs font-semibold text-white">
                {profileData.brandMark}
              </span>
              <span>{profileData.brandTitle}</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-inverse">
              {profileData.footer.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:gap-14">
            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-mint">
                Navigation
              </p>
              <ul className="mt-3 space-y-2.5">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-muted-inverse transition-colors hover:text-ink-inverse"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/projects"
                    className="text-sm text-muted-inverse transition-colors hover:text-ink-inverse"
                  >
                    Case Studies
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-mint">
                Connect
              </p>
              <ul className="mt-3 space-y-2.5">
                {socialLinksData.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-muted-inverse transition-colors hover:text-ink-inverse"
                    >
                      <SocialIcon name={item.icon} className="h-3.5 w-3.5 text-mint" />
                      <span>{item.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-hairline-dark pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs text-muted-inverse">
            © 2026 {profileData.footer.copyrightOwner}. All rights reserved.
          </p>

          <a
            href="#top"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-hairline-dark px-3.5 py-1.5 font-mono text-xs text-muted-inverse transition-colors hover:border-mint/60 hover:text-mint"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
