---
ontology: true
type: plan
domain: portfolio
summary: Two-task implementation plan for the recruiter-facing sidebar-resume portfolio
tags: [portfolio, html, css, static-site, plan]
status: active
related: [../specs/2026-12-29-portfolio-design]
---

# Sidebar Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the old terminal template with a one-page, recruiter-facing portfolio for Dev Kumar in a sidebar-resume layout.

**Architecture:** One static `index.html` holding all content as semantic HTML, one `style.css` for layout and look, the resume PDF beside them. A stdlib-only Python script (`tests/check_site.py`) checks structure, content, links and privacy rules. Headless Chrome screenshots check the layout. The repo is initialised before Task 1, with `.gitignore` covering `.superpowers/`, `.base-ast/`, `.DS_Store`.

**Tech Stack:** HTML5, CSS3, Python 3.11 stdlib (check script only), headless Google Chrome (screenshots only).

**Spec:** `docs/superpowers/specs/2026-12-29-portfolio-design.md`

## Global Constraints

- Plain HTML + CSS only: no JavaScript, no build step, no dependencies, no external font or CDN requests.
- Colours: sidebar navy `#1e293b`, accent sky `#38bdf8`, main background white, body text `#0f172a`, muted `#64748b`.
- Desktop: fixed left sidebar (~300px), main column scrolls. Below ~900px wide the sidebar becomes a header block at the top, sections stack below.
- Main section order: About, Experience, Skills, Projects, Education, Certifications & Awards.
- No phone number or home address in the page markup.
- Experience and ChessBlunderAI bullets verbatim from the resume.
- `<title>Dev Kumar · Software Engineer</title>`.
- No animations, boot screens, typing effects, loaders.
- WCAG AA contrast, landmarks, visible keyboard focus. Lighthouse accessibility ≥ 95.
- All `href`/`src` are relative or absolute URLs, never root-relative (`/…`): the site will be served from a GitHub Pages sub-path.

## Review Focus

1. **Phone at 375px:** the long email address and tag rows wrap; no horizontal scrollbar. (Task 2, step 4 screenshot `375x812`.)
2. **Short laptop, 1280×650:** the whole sidebar, including the resume button, stays reachable: it fits or scrolls inside itself. (Task 2, step 4 screenshot `1280x650`.)
3. **Exactly at the breakpoint, 900 vs 899px:** no half-state where the sidebar overlaps the main column. (Task 2, step 4 screenshots `900x800`, `899x800`.)
4. **Keyboard-only visitor:** the first Tab lands on a "Skip to content" link; every link, including the resume button on navy, shows a visible focus ring. (Task 1 check `skip link first`; Task 2 check `:focus-visible`.)
5. **Served from a sub-path** (`https://<user>.github.io/<repo>/`): stylesheet and resume still load. (Task 1 check `no root-relative URLs`.)

---

### Task 1: Page content and structure (`index.html`) with its check script

**Files:**
- Create: `tests/check_site.py`
- Replace: `index.html` (full rewrite)
- Delete: `data.js`, `script.js`
- Leave: `style.css` (rewritten in Task 2), `Dev_Kumar_Resume.pdf`

**Interfaces:**
- Consumes: nothing.
- Produces (Task 2 styles exactly these hooks):
  - `a.skip-link` (first element in `<body>`, `href="#main"`)
  - `header.sidebar` containing, in order: `div.avatar` (text `DK`, `aria-hidden="true"`), `h1`, `p.role`, `p.location`, `p.status`, `ul.contact` (`li > a` each), `a.btn-resume`
  - `main#main` containing `section#about`, `#experience`, `#skills`, `#projects`, `#education`, `#certifications`, each starting with an `h2`
  - Experience: one `article.job` per role: `h3` (role title), `p.meta` (company · place · dates), `ul` (bullets)
  - Skills: `div.skill-group` × 3: `h3` + `ul.tags`
  - Projects: `article.project.featured` (ChessBlunderAI), then `div.project-grid` holding 4 × `article.project`. Each project: `h3`, description (`ul` for featured, `p` for the rest), `ul.tags`, `p.links` with two `a` (Code, Live)
  - Education: `article.job` (same hooks as Experience, no `ul`)
  - Certifications: plain `ul`
  - `<link rel="stylesheet" href="style.css">` in `<head>`

- [ ] **Step 1: Write the check script `tests/check_site.py`**

Stdlib only (`html.parser`, `html`, `re`, `pathlib`). Collect every failure, print each as `FAIL: <msg>`, exit 1 if any, else print `OK: N checks` and exit 0. Compare text after stripping tags, collapsing whitespace and `html.unescape` (so `&mdash;` and `—` both match). The checks:

```python
EXPECTED_SECTIONS = ["about", "experience", "skills", "projects", "education", "certifications"]
REQUIRED_HREFS = [
    "#main",
    "mailto:devkumar6575@gmail.com",
    "https://github.com/itsdevbuilds",
    "https://www.linkedin.com/in/dev-kumar-70a41a19b",
    "Dev_Kumar_Resume.pdf",
    "https://github.com/itsdevbuilds/ChessBlunderAI", "https://chess-blunder-ai.vercel.app/",
    "https://github.com/itsdevbuilds/LifeGrid", "https://life-grid-eight.vercel.app",
    "https://github.com/itsdevbuilds/Salvo", "https://salvo-beige.vercel.app/",
    "https://github.com/itsdevbuilds/wordtyping", "https://wordtyping.vercel.app/",
    "https://github.com/itsdevbuilds/Reactris", "https://reactris-khaki.vercel.app",
]
REQUIRED_TEXT = [
    "Software Development Engineer II", "Software Development Engineer I", "Software Engineering Intern",
    "Delhi, India", "Open to opportunities", "devkumar6575@gmail.com",
    "Wadhwani AI", "Saviynt Technology",
    "01/2026 – Present", "01/2023 – 12/2025", "02/2022 – 05/2022", "2018 – 2022",
    "100K+ users", "1.8M+ records", "IGA100 and IGA200",
    "four years of building production backends",
    "Jaypee University of Information Technology", "GPA 8.43",
    "GATE 2022", "All India Rank 9198",
    "ChessBlunderAI", "LifeGrid", "Salvo", "wordtyping", "Reactris",
]
# assertions (one FAIL message each):
#  html lang == "en"
#  exactly one <h1>, its text == "Dev Kumar"
#  <title> text == "Dev Kumar · Software Engineer"
#  <meta name="description">, <meta property="og:title">, <meta property="og:description"> present with non-empty content
#  at least one <header> and one <main id="main">
#  no <script> tag anywhere
#  [section ids in document order] == EXPECTED_SECTIONS, and each section's first element is <h2>
#  skip link first: the first <a> in <body> has class "skip-link" and href "#main"
#  every href in REQUIRED_HREFS appears on some <a>
#  every <a href="Dev_Kumar_Resume.pdf"> has a download attribute
#  every <a target="_blank"> has "noopener" in rel
#  no root-relative URLs: no href/src starting with "/"
#  every relative href/src (not http:, https:, mailto:, #) points at a file that exists under the repo root
#  every string in REQUIRED_TEXT appears in the page text
#  privacy: no "+91" and no 10-digit Indian mobile number in the raw HTML
#  bullet counts: <li> inside #experience == 11; <li> inside #skills == 18
#  projects: <article> inside #projects == 5; exactly one has class "featured"; <li> inside the featured article's first <ul> == 3
#  old template gone: data.js and script.js do not exist
```

- [ ] **Step 2: Run it and confirm it fails against the old page**

Run: `python3 tests/check_site.py`
Expected: exit 1, many `FAIL:` lines (for example `FAIL: <title> …`, `FAIL: no <script> tag`, `FAIL: old template gone …`).

- [ ] **Step 3: Delete `data.js` and `script.js`, rewrite `index.html`**

`<head>`: `<meta charset="utf-8">`, viewport `width=device-width, initial-scale=1`, the title, `<meta name="description" content="Dev Kumar — Software Development Engineer II in Delhi, India. Backend and full-stack engineer: FastAPI, RabbitMQ, React, Next.js.">`, `og:title` = `Dev Kumar · Software Engineer`, `og:description` = same as description, `og:type` = `website`, stylesheet link.

Use the hooks from Interfaces. External links (`https:`) get `target="_blank" rel="noopener"`. `mailto:` and the resume do not open new tabs. Exact copy:

**Sidebar:** avatar `DK` · h1 `Dev Kumar` · role `Software Development Engineer II` · location `Delhi, India` · status `Open to opportunities` · contact links, visible text: `devkumar6575@gmail.com` (mailto), `GitHub`, `LinkedIn` · button `Download resume` → `Dev_Kumar_Resume.pdf` with `download`.

**About** (h2 `About`):
> Software engineer with four years of building production backends at Wadhwani AI — a FastAPI platform serving 100K+ users, asynchronous processing pipelines on RabbitMQ, and a storage layer spanning GCS, S3 and MinIO. Comfortable across the stack with React and Next.js. Outside work I build full-stack apps and browser games — ChessBlunderAI, LifeGrid, Salvo and more.

**Experience** (h2 `Experience`), three `article.job`:

1. h3 `Software Development Engineer II` · meta `Wadhwani AI · Delhi, India · 01/2026 – Present`
   - Architected and shipped a production-grade FastAPI backend from the ground up, implementing JWT authentication, role-based access control, and configurable workflows, handling a load of 100K+ users.
   - Engineered a storage abstraction layer that decouples application logic from vendor-specific APIs, enabling ownership-scoped presigned URLs for direct-to-storage uploads in GCS, S3, and MinIO through a unified pluggable interface.
   - Architected an asynchronous processing pipeline using RabbitMQ with consumer-specific routing and independently deployable workers, coordinating multi-stage processing through an explicit lifecycle state machine.
   - Architected and implemented a period-over-period comparison engine across backend and frontend, consolidating duplicated classification logic into a shared builder that reduced code duplication and eliminated inconsistencies in live-data results.
2. h3 `Software Development Engineer I` · meta `Wadhwani AI · Delhi, India · 01/2023 – 12/2025`
   - Implemented time-window-based scheduling with multi-stage validation and a database-level exclusion constraint to prevent overlapping active windows, maintaining 100% backward compatibility during live rollouts.
   - Made outbound third-party delivery fault-tolerant using bounded retries, asynchronous non-blocking writes, and a status-driven state machine, improving delivery reliability by 40%.
   - Automated content ingestion by replacing manual database insertions with a Python API-driven pipeline using rate-limited and throttled requests, reducing manual effort while preventing server overload.
   - Strengthened API and database-level validation through schema constraints and cross-field validation, reducing data-integrity issues by 30% across new workflows.
   - Implemented metric-based reclassification system for 1.8M+ records.
3. h3 `Software Engineering Intern` · meta `Saviynt Technology · 02/2022 – 05/2022`
   - Resolved customer-reported issues via Jira using Groovy scripting and JUnit testing; worked with Freshdesk, MySQL, Tomcat, and AWS.
   - Earned IGA100 and IGA200 certifications in Identity Governance and Administration.

**Skills** (h2 `Skills`): `Languages`: JavaScript, TypeScript, Python, C++, SQL · `Frameworks`: React, FastAPI, Next.js, Django, PostgreSQL, Material UI, TailwindCSS · `Tools`: Git, GCP, AWS, Docker, Kubernetes, MongoDB.

**Projects** (h2 `Projects`). Link text `Code` and `Live` on every card.

- Featured `ChessBlunderAI`, bullets:
  - Engineered a chess analysis service (FastAPI + python-chess) grading each move by centipawn loss, running three Stockfish evaluations per ply to isolate player-attributable loss and classify it across six accuracy tiers.
  - Built a rules-based explanation engine that diagnoses why a move failed — missed forced mate, allowed mate, hung piece (via attacker/defender counting and exchange simulation), king exposure — in prioritized order, with no LLM in the path.
  - Added a Groq LLaMA-3.3-70B coaching endpoint over the analysis payload; containerized the backend with Stockfish and served a React + Vite move-replay UI with board annotations.
  - Tags: FastAPI, python-chess, Stockfish, React, Vite, Docker · Code `https://github.com/itsdevbuilds/ChessBlunderAI` · Live `https://chess-blunder-ai.vercel.app/`
- `LifeGrid`: Personal life-logging web app for tracking how each hour is spent, with daily reflections and insights. Tags: Next.js, FastAPI, PostgreSQL, TypeScript · Code `https://github.com/itsdevbuilds/LifeGrid` · Live `https://life-grid-eight.vercel.app`
- `Salvo`: Fast, modern browser Battleship: play a smart AI, drag-and-drop fleet placement, mobile-friendly, installable as a PWA, no sign-up. Tags: React, TypeScript, PWA, Game AI · Code `https://github.com/itsdevbuilds/Salvo` · Live `https://salvo-beige.vercel.app/`
- `wordtyping`: Space-themed typing game: defend against descending word enemies by typing them correctly, with progressive difficulty and real-time WPM tracking. Tags: React, TypeScript, TailwindCSS · Code `https://github.com/itsdevbuilds/wordtyping` · Live `https://wordtyping.vercel.app/`
- `Reactris`: Classic Tetris rebuilt with React and TypeScript. Tags: React, TypeScript · Code `https://github.com/itsdevbuilds/Reactris` · Live `https://reactris-khaki.vercel.app`

**Education** (h2 `Education`): h3 `B.Tech, Computer Science and Engineering` · meta `Jaypee University of Information Technology · Himachal Pradesh, India · 2018 – 2022` · `p` `GPA 8.43`.

**Certifications & Awards** (h2 `Certifications & Awards`), `ul`:
- GATE 2022: All India Rank 9198 in Computer Science
- IGA100 and IGA200: Identity Governance and Administration (Saviynt)

Footer: `<footer>` inside `main`, text `© 2026 Dev Kumar`.

- [ ] **Step 4: Run the check script**

Run: `python3 tests/check_site.py`
Expected: `OK: …` and exit 0.

- [ ] **Step 5: Commit**

```bash
git add index.html tests/check_site.py
git rm data.js script.js
git commit -m "feat: rewrite portfolio content as static sidebar-resume page"
```

---

### Task 2: Layout and look (`style.css`)

**Files:**
- Replace: `style.css` (full rewrite)
- Modify: `tests/check_site.py` (add CSS checks)

**Interfaces:**
- Consumes: Task 1's hooks (see Task 1 Interfaces), unchanged. Do not edit `index.html` unless a hook is missing; if so, report it.
- Produces: nothing later tasks use.

- [ ] **Step 1: Add CSS checks to `tests/check_site.py`**

Read `style.css` as text and add these failures:

```python
#  "#1e293b" and "#38bdf8" both appear
#  "@media" with "900px" appears
#  ":focus-visible" appears
#  no "@keyframes" and no "animation" anywhere
#  no "@import" and no "url(" pointing at http(s) (no external fonts/CDNs)
```

- [ ] **Step 2: Run it and confirm it fails against the old stylesheet**

Run: `python3 tests/check_site.py`
Expected: exit 1 with CSS `FAIL:` lines (the old file has `@keyframes` and no navy).

- [ ] **Step 3: Rewrite `style.css`**

Values the spec pins, plus calls already made:
- Font stack: `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`. Body text `#0f172a` on `#ffffff`, muted `#64748b`.
- **≥ 900px:** `header.sidebar` is `position: sticky; top: 0; height: 100vh; overflow-y: auto; width: 300px`, background `#1e293b`, text `#e2e8f0`, secondary text `#94a3b8`. Main column sits to its right (flex or grid on `body`), content max-width `760px`, centred in the space right of the sidebar.
- **< 900px:** sidebar is a normal-flow block at the top (`position: static; height: auto; width: auto`), same colours; main stacks below.
- Avatar: 72px circle, background `#475569`, text `#e2e8f0`.
- `a.btn-resume`: background `#38bdf8`, text `#0f172a`, block-level button look.
- Links in `main`: `#0369a1` (the sky accent `#38bdf8` fails AA as text on white; sky-700 passes). Links in the sidebar: `#38bdf8` (passes on navy).
- `ul.tags li`: background `#e0f2fe`, text `#0f172a`, small pill.
- Cards (`article.project`, `article.job` optional): 1px border `#e2e8f0`. `div.project-grid`: two columns when the main column is wide enough, one column on phones. In the grid, each card's Code/Live row sits at the card's bottom, so the rows line up across a pair.
- `ul.contact a`: `overflow-wrap: anywhere` so the email wraps.
- `a.skip-link`: visually hidden until focused, then visible at top-left.
- Focus: `:focus-visible { outline: 3px solid … ; outline-offset: 2px }`, `#0f172a` in `main`, `#38bdf8` in the sidebar.
- No animations or transitions.

- [ ] **Step 4: Run checks and take screenshots**

Run: `python3 tests/check_site.py`
Expected: `OK: …`, exit 0.

Then:

```bash
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
mkdir -p .superpowers/shots
for s in 1280x800 1280x650 900x800 899x800 375x812; do
  "$CHROME" --headless=new --disable-gpu --screenshot=".superpowers/shots/$s.png" \
    --window-size="${s/x/,}" "file://$PWD/index.html"
done
```

Open each PNG with the Read tool. Expected:
- `1280x800`, `900x800`: navy sidebar on the left with DK circle, name, role, location, status, three contact links, resume button; About and Experience to the right.
- `1280x650`: the sidebar either shows the resume button or is visibly scrollable inside itself (it must not just be cut off).
- `899x800`, `375x812`: navy block on top, full width, no sidebar beside the content; no horizontal scrollbar; the email address wraps inside the block.

- [ ] **Step 5: Commit**

```bash
git add style.css tests/check_site.py
git commit -m "feat: sidebar-resume layout and styling"
```
