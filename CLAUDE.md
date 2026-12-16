# khader-portfolio

Personal portfolio site for Khader Ballout (DevOps & Cloud Engineer). Static site: plain HTML, CSS and JavaScript, no build step, no dependencies.

- GitHub: `KhaderBallout/khader-portfolio` (**private**), branch `main`
- Local path: `C:\Users\khader\Desktop\khader-lab\khader-portfolio` (all of the owner's apps and code live under `khader-lab`)
- Design: midnight blue with electric cyan glow, glassmorphism, dark and light themes

## Files

```
index.html     all page sections and markup
css/style.css  design tokens, both themes, components, responsive rules
js/main.js     all behaviour (theme toggle, nav, typewriter, terminal tabs, skills filter,
               copy buttons, scroll reveal, back-to-top)
server.js      zero-dependency Node static server for local preview (port 3000; blocks server.js, .git, docs)
scripts/build.js  makes dist/ (public files, minified CSS) for deployment
favicon.svg, og-image.png, robots.txt, Khader_Ballout_CV.pdf   static assets
README.md      public-style project docs and deployment guide
CLAUDE.md      this file (AGENTS.md points here)
```

## Run it locally

```powershell
node server.js        # then open http://localhost:3000
```

In the Claude desktop app the preview is configured in `C:\Users\khader\Desktop\khader-lab\.claude\launch.json` (name `portfolio`, port 3000). That file sits outside this repo.

`server.js` now blocks path traversal and repo internals, but it is still a local preview server only. Deploy `dist/` (from `node scripts/build.js`), never `server.js`.

## Page sections (in order)

Hero (typewriter, stats ribbon, interactive terminal) → About → Experience (R365, Nokia, Gaza Sky Geeks, Exalt Technologies internship) → **Projects (4 cards: Fluenta, GitOps Platform, LEADOW, Certificate Inspector)** → Skills (filterable matrix) → Certifications (CKA, Security+, Aspire Leaders Program) → Education + Publication → Contact → Footer.

The navbar and footer link to each section by id (`#about`, `#experience`, `#projects`, `#skills`, `#certifications`, `#education`, `#publications`, `#contact`).

## Theme system (dark and light)

- Theme is the `data-theme="dark|light"` attribute on `<html>`.
- A small inline script in `<head>` sets it before first paint from `localStorage['theme']`, falling back to `prefers-color-scheme`. `initThemeToggle()` in `main.js` handles the navbar button and follows OS changes until the visitor picks manually.
- Dark values live in `:root`. Light overrides live in the `[data-theme="light"]` block near the top of `style.css`.
- **Never hard-code colours.** Use variables: `--bg-*`, `--text-*`, `--border-*`, `--accent-*`, `--fill-soft/strong/border`, `--card-soft/solid`, `--input-bg*`, `--tag-text`, `--link-hover`. The terminal widget has its own set, `--term-*`. If you add a variable, define it in both `:root` and the light block.
- Inline `style="..."` attributes that carry a colour must use a variable too (a few already do, for example `var(--term-text)`).
- `--accent-cyan` is darker in light mode (`#0369a1`) so text stays readable. Anything that puts dark text on a cyan fill uses the gradient `--grad-cyan-blue`, which is the same in both themes.
- After changing colours, check both themes. Contrast target is at least 4.5:1 for normal text.

## Conventions and gotchas

- **Scroll reveal:** elements with `.fade-in-up` start hidden and get `.revealed` from an `IntersectionObserver` (threshold 0). Tall cards used to stay invisible with a higher threshold. New sections should use `.fade-in-up`.
- **Navbar width:** the hamburger menu starts at **1080px** and the "Available for Roles" pill hides below 1280px. Adding a nav item or button can overflow the bar. Re-test widths around 1082, 1280 and 800.
- **Terminal tabs** must stay on one line (`white-space: nowrap`). The kubectl output uses `.t-table` for fixed columns.
- **CV button** is a plain download link to `Khader_Ballout_CV.pdf` (Europass export, includes phone and home address: remove the address before the site goes public).
- **No contact form** (removed 2026-12-16 by the owner): contact is by the copy-able email, phone, LinkedIn and location cards.
- **Line endings:** the repo shows "LF will be replaced by CRLF" warnings on Windows. They are harmless.
- Fonts load from Google Fonts (Plus Jakarta Sans, JetBrains Mono).

## Decisions already made

- Repo stays **private**. Do **not** deploy yet. GitHub Pages from a private repo needs a paid plan, so the alternative is a public repo or another static host. Ask first.
- The 3.69 GPA is **kept** in the hero tile, the Education card and the CV. The About text says only "High Honors".
- The publication is LEADOW (Springer, ODSIE 2023), DOI `10.1007/978-3-031-81458-7_4`, linked from its card.
- LinkedIn is in the contact section, footer and CV.
- Projects section is filled with four cards. The GitOps Platform card has no link (repo not found on GitHub). Other candidate repos, not used yet: `Beacon`, `Docker-ToDo-Mern`, `ChatApp`, `Weather`, `BankStatementAnalyzer` (public); `nginx-helm-chart`, `certificate-checker`, `Nutanix_CURD`, `english-app` (private, so show them without a link). Read each repo's README before writing its summary.

## Open work

2. SEO, after the final URL is known: `og:url`, canonical link, `sitemap.xml` (add a Sitemap line to `robots.txt`), absolute URLs for `og:image` / `twitter:image`. Already done: Twitter card, JSON-LD Person, favicon.svg, og-image.png, robots.txt.
3. Accessibility: done (skip link, tab roles + arrow keys, focus ring, reduced motion). A screen-reader pass is still untested.
4. Performance: preconnect, non-blocking fonts and CSS minify are done; JS is not minified; fonts are not self-hosted.
6. Deployment, when the owner says so (GitHub Actions to Pages, or another static host).
7. (Decided 2026-12-16: keep the old Desktop/Projet/My-Blog folder; do not ask again.)

## Working agreements

- Commit and push only when asked.
- Keep replies short. Say when something was not verified.
- Check changes in the running preview in both themes before calling them done.
