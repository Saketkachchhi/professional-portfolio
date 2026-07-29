# Professional Portfolio — Saket Kachchhi

A single-page portfolio site built with Next.js, showcasing projects at the intersection of technical engineering and business strategy — data analytics, operations research, and applied AI.

**Live site:** _deployed on Vercel — add your production URL here_

## Overview

The site is one scrolling page (`app/page.tsx`) with four sections: an asymmetric Hero, a "Bento Box" grid About section, a filterable Portfolio grid, and Contact. Every project shown in the Portfolio section is authored as a standalone Markdown file and rendered dynamically — no hardcoded project data anywhere in the UI.

## Features

- **Asymmetric Hero** — headline with a subtle gradient accent, headshot in a rounded "squircle" frame, primary/secondary CTAs (View My Work, Download Resume).
- **Bento Box About grid** — CSS Grid layout with interactive hover states, covering narrative, academics, leadership roles, tech stack, and location.
- **Markdown-driven Portfolio engine** — drop a `.md` file in `content/projects/`, it appears in the grid automatically, no code changes required.
- **Filterable project grid** — filter by track: All, Healthcare, Supply Chain & Logistics, FinTech & Retail, Sports & EdTech.
- **Deep-dive modal** — click any project card to open a modal rendering the full case study body (Markdown, including GFM tables) via `react-markdown`, plus tech-stack tags and a "View Project on GitHub" link.
- **Sticky navbar & footer** — resume download, email, LinkedIn, and GitHub links throughout.
- **Minimalist corporate design system** — white background, light-gray dividers, navy accent, fully responsive.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4 |
| Content parsing | `gray-matter` (Markdown frontmatter) |
| Case-study rendering | `react-markdown` + `remark-gfm` |
| Deployment | Vercel |

## Project Structure

```
app/
├── page.tsx                 # Hero, About (Bento grid), Portfolio, Contact
├── layout.tsx                # Root layout, fonts, Navbar/Footer
└── components/
    ├── Navbar.tsx
    ├── Footer.tsx
    ├── Portfolio.tsx         # Filter state + grid
    ├── ProjectCard.tsx       # Card w/ cover image or gradient fallback
    └── ProjectModal.tsx      # Deep-dive modal w/ Markdown rendering

content/
└── projects/*.md             # One file per project (frontmatter + case study)

lib/
├── projects.ts                # Reads & parses content/projects/*.md
└── project-tracks.ts          # Shared Track type + constants

public/
├── resume.pdf
├── headshot.jpg
└── ...                        # logos, cover images
```

## Adding a New Project

Create a new file in `content/projects/` with this frontmatter schema:

```markdown
---
title: "Project Title"
track: "Healthcare" | "Supply Chain & Logistics" | "FinTech & Retail" | "Sports & EdTech"
techStack: ["Python", "..."]
summary: "One-sentence summary shown on the card."
githubUrl: "https://github.com/your-username/your-repo"
coverImage: "https://images.unsplash.com/photo-..."   # optional — omit for a navy gradient fallback
---

## The Core Problem

...

## Architectural Solution

...

## Measurable Business Impact

...
```

The project appears in the Portfolio grid automatically on next build/refresh — no other code changes needed.

## Running Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables are required.

## Deployment

This project has no server-side secrets or environment variables, so it deploys to Vercel with zero configuration — connect the GitHub repo and deploy.
