# Anji Reddy Ambati — Developer Portfolio

Personal portfolio website built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide React**.

## Overview

- **Design System**: Warm ivory (`#F5F4EF`), deep navy (`#101D35`), electric blue (`#4169E1`), and mint (`#71D5C1`) palette paired with self-hosted **Space Grotesk**, **Inter**, and **IBM Plex Mono** typography.
- **Data-Driven Architecture**: Portfolio content (`src/data/`) is cleanly separated from presentation components (`src/components/`).
- **Sections & Routes**:
  - `/` — Hero introduction, About, Technical Skills (8 categories), Project Showcase with domain filtering, Internship Experience timeline, Education/Certifications/Achievements/Coding Profiles, and Contact section.
  - `/projects` — Searchable and filterable project archive.
  - `/projects/[slug]` — Individual project case study pages with feature breakdowns, repository links, and an interactive screenshot gallery lightbox.

## Getting Started

```bash
pnpm install
pnpm run dev
```

Open `http://localhost:3000` in your browser.

## Verification Scripts

```bash
pnpm exec tsc --noEmit
pnpm run lint
pnpm run build
```
