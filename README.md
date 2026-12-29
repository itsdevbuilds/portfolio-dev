# portfolio-dev

Personal portfolio site for Dev Kumar, a software engineer. It is a one-page resume with a fixed sidebar holding contact links and a resume download. The main column covers about, experience, skills, projects, education and certifications.

Plain HTML and CSS. No JavaScript, no build step, no dependencies.

## Files

| Path | What it is |
|------|------------|
| `index.html` | The whole page |
| `style.css` | Styles: navy and sky-blue theme, single column below 900px |
| `Dev_Kumar_Resume.pdf` | Resume, linked from the sidebar download button |
| `tests/check_site.py` | Static checks on the page (structure, links, accessibility basics, no phone number) |
| `docs/superpowers/` | Design spec and build plan |

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Check

```sh
python3 tests/check_site.py
```

Stdlib only. Prints `OK: N checks`, or one `FAIL:` line per problem and exits 1.

## Deploy

GitHub Pages: Settings → Pages → Deploy from a branch → `main`, folder `/ (root)`. All paths are relative, so the site works under `/portfolio-dev/`.
