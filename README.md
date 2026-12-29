# portfolio-dev

Personal portfolio site for Dev Kumar, a software engineer. The page is a bento grid: one tile per part of the resume (profile, about, impact, experience, projects, skills, education, certifications). Clicking a tile opens it in a dialog with the full detail. Each dialog has its own URL hash, so `/#salvo` or `/#experience` link straight to it.

React 19, TypeScript and Vite. No UI or animation library: the dialog is a native `<dialog>`, and the tile-to-dialog morph uses the browser's View Transitions API where supported.

## Files

| Path | What it is |
|------|------------|
| `src/content.ts` | Every word on the site. Edit content here |
| `src/sections.tsx` | The list of tiles: id, title, tile face and detail view |
| `src/App.tsx` | Grid, hash routing and the detail dialog |
| `src/tiles/` | Tile faces (the grid) |
| `src/details/` | Detail views (the dialogs) |
| `src/styles/base.css` | Design tokens, grid layout, tile and dialog shells |
| `public/Dev_Kumar_Resume.pdf` | Resume, linked from the profile tile |

To move a tile, edit the `grid-template-areas` in `src/styles/base.css`; there is one layout for desktop, tablet (≤960px) and mobile (≤600px).

## Run locally

```sh
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck, then build to dist/
```

## Deploy

Not set up yet. The site needs a build step, so GitHub Pages must serve the output of `npm run build` (`dist/`), not `main` as it is. The build uses relative paths, so the site works under `/portfolio-dev/`.
