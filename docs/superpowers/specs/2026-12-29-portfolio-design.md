---
ontology: true
type: spec
domain: portfolio
summary: Design for a one-page recruiter-facing portfolio, sidebar-resume layout, plain HTML and CSS
tags: [portfolio, html, css, static-site, design]
status: active
---

# Portfolio — design

## Intent

Recruiters land on the page and, within seconds, get the full picture of Dev Kumar: who they are, what they have built, where they have worked, and how to reach them. "Simple" means simple to build and host, not thin on content. Content comes from `Dev_Kumar_Resume.pdf` in this folder, plus project details from Dev's GitHub (`itsdevbuilds`).

## Goals

- Everything on the resume is on the page.
- Contact links and a **Download resume** button are visible at all times.
- Experience leads (Dev is already working); education comes later.
- Loads instantly, works with JavaScript off, readable on phones, meets basic accessibility (WCAG AA contrast, landmarks, keyboard focus).

## Non-goals

Blog, CMS, contact form, analytics, dark-mode toggle, animations, multiple pages, print stylesheet (the PDF covers printing).

## Anti-goals

- Anything that delays content: boot screens, typing effects, loaders.
- A gimmicky look that puts off non-technical recruiters.
- Phone number or home address in the page markup.
- Employer-confidential detail beyond what the resume already says (no partner, donor or programme names).

## Approaches

1. **Plain HTML + CSS, content written into the page — picked.** One `index.html`, one `style.css`, zero JavaScript. Fastest, crawlable, nothing to break. Cost: edits mean editing HTML.
2. Keep the existing `data.js` + `script.js` renderer. Tidy content file, but blank page without JS, weaker link previews, ~100 lines of render and escaping code, mostly rewritten anyway.
3. Next.js. Dev knows it, but a build step and dependencies for one page is overkill.

Dev picked 1.

## Decided

- **Layout: "B · Sidebar resume"** (picked from mockups). Desktop: fixed left sidebar (~300px), main column scrolls. Below ~900px wide the sidebar becomes a header block at the top, sections stack below.
- **Colours:** sidebar navy `#1e293b`, accent sky `#38bdf8`, main background white, body text `#0f172a`, muted `#64748b`.
- **Stack:** plain HTML + CSS, no JavaScript, no build step, no dependencies.
- **Hosting:** GitHub Pages.
- **Projects are a one-time copy from GitHub**, not a live fetch: live fetching needs JavaScript, which approach 1 rules out. New projects get added by editing the HTML.
- The old terminal template (`data.js`, `script.js`, current `index.html` and `style.css`) is replaced entirely.

## Content map

**Sidebar:** "DK" initials circle (no photo supplied) · Dev Kumar · Software Development Engineer II · Delhi, India · Open to opportunities · links: Email `mailto:devkumar6575@gmail.com`, GitHub `https://github.com/itsdevbuilds`, LinkedIn `https://www.linkedin.com/in/dev-kumar-70a41a19b` · **Download resume** button linking `Dev_Kumar_Resume.pdf`.

**Main column, in order:**

1. **About** — draft (Claude's wording, Dev to approve):
   > Software engineer with four years of building production backends at Wadhwani AI — a FastAPI platform serving 100K+ users, asynchronous processing pipelines on RabbitMQ, and a storage layer spanning GCS, S3 and MinIO. Comfortable across the stack with React and Next.js. Outside work I build full-stack apps and browser games — ChessBlunderAI, LifeGrid, Salvo and more.
2. **Experience** — Wadhwani AI, Delhi: SDE II (01/2026 – Present, 4 bullets) and SDE I (01/2023 – 12/2025, 5 bullets); Saviynt Technology: Software Engineering Intern (02/2022 – 05/2022, 2 bullets). Bullets verbatim from the resume.
3. **Skills** — tag groups: Languages (JavaScript, TypeScript, Python, C++, SQL); Frameworks (React, FastAPI, Next.js, Django, PostgreSQL, Material UI, TailwindCSS); Tools (Git, GCP, AWS, Docker, Kubernetes, MongoDB). Grouping copied from the resume as-is.
4. **Projects** — five, copied once from GitHub into the HTML (not fetched live). ChessBlunderAI is a full-width featured card with its 3 resume bullets; the other four sit in a 2×2 card grid with a one-line description. No years on project cards. Every card links Code and Live.
   - **ChessBlunderAI** (featured) — resume bullets verbatim. Tags: FastAPI, python-chess, Stockfish, React, Vite, Docker. Code `https://github.com/itsdevbuilds/ChessBlunderAI` · Live `https://chess-blunder-ai.vercel.app/`
   - **LifeGrid** — Personal life-logging web app for tracking how each hour is spent, with daily reflections and insights. Tags: Next.js, FastAPI, PostgreSQL, TypeScript. Code `https://github.com/itsdevbuilds/LifeGrid` · Live `https://life-grid-eight.vercel.app`
   - **Salvo** — Fast, modern browser Battleship: play a smart AI, drag-and-drop fleet placement, mobile-friendly, installable as a PWA, no sign-up. Tags: React, TypeScript, PWA, Game AI. Code `https://github.com/itsdevbuilds/Salvo` · Live `https://salvo-beige.vercel.app/`
   - **wordtyping** — Space-themed typing game: defend against descending word enemies by typing them correctly, with progressive difficulty and real-time WPM tracking. Tags: React, TypeScript, TailwindCSS. Code `https://github.com/itsdevbuilds/wordtyping` · Live `https://wordtyping.vercel.app/`
   - **Reactris** — Classic Tetris rebuilt with React and TypeScript. Tags: React, TypeScript. Code `https://github.com/itsdevbuilds/Reactris` · Live `https://reactris-khaki.vercel.app`
5. **Education** — Jaypee University of Information Technology, Himachal Pradesh · B.Tech Computer Science and Engineering · GPA 8.43 · 2018 – 2022.
6. **Certifications & Awards** — GATE 2022: All India Rank 9198 in Computer Science · IGA100 and IGA200 (Identity Governance and Administration, Saviynt).

**Head:** `<title>Dev Kumar · Software Engineer</title>`, meta description, Open Graph title and description for LinkedIn previews.

## Open items for Dev

- **Phone number in the PDF.** The page never shows it, but the downloadable resume does. Default: link the PDF as-is. If Dev supplies a phone-free copy, link that instead.
- **"Open to opportunities"** badge in the sidebar. Default: shown. Remove if current employer visibility is a concern.

## Left to the builder

Type scale, spacing, system font stack choice, whether links get small inline SVG icons or text labels, exact breakpoint, hover and focus styles (focus must be visible).

## Verification

- Open the page at desktop (1280px) and phone (375px) widths; sidebar pinned on desktop, stacked header on phone.
- Every link resolves; resume downloads.
- No console errors; HTML has `lang`, one `h1`, landmarks (`aside`/`header`, `main`), sections with `h2`.
- Lighthouse accessibility ≥ 95.
