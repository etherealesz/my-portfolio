# Enardo Stefanus — Portfolio

Personal portfolio of Enardo Stefanus, Full-Stack Developer / Data Analyst. A single page laid out like a printed magazine: a full-width masthead, section titles that stay pinned while content scrolls, serif headlines, mono labels and one blue accent. It has dark and light ("paper") themes.

Live: https://enardo-stefanus.vercel.app

## Stack

- React 18 + TypeScript + Vite 5, managed with [Bun](https://bun.sh)
- Tailwind CSS 3, with colors as CSS variables so both themes share one set of classes
- Google Fonts: Newsreader (headlines), Geist (body), JetBrains Mono (labels)
- Prettier, configured the same as exodus-fe
- Hosted on Vercel

No UI or icon libraries; the only runtime dependencies are `react` and `react-dom`.

## Getting started

Requires Bun 1.3 or newer.

```bash
bun install
bun run dev
```

The dev server runs at `http://localhost:3000/`.

| Script              | What it does                                       |
| ------------------- | -------------------------------------------------- |
| `bun run dev`       | Start the dev server                               |
| `bun run build`     | Type check, then build into `dist/`                |
| `bun run preview`   | Serve the production build locally                 |
| `bun run typecheck` | Type check only (unused variables count as errors) |
| `bun run format`    | Format everything with Prettier                    |

## Project structure

The layout follows the feature folders in exodus-fe (for example `activities/geotagging`): `App.tsx` only renders the view, and each kind of file has its own underscore folder.

```
src/
├── main.tsx                     React entry point
├── App.tsx                      Renders PortfolioView
├── index.css                    Theme variables, base styles, shared classes
├── _components/
│   ├── PortfolioView.tsx        Page shell: theme, active section, reveal
│   ├── Nav/                     Nav, MobileMenu, ThemeToggle
│   ├── Hero/                    Hero, HeroMeta, HeroName, HeroPortrait,
│   │                            HeroIntro, HeroCurrent, SignalField
│   ├── Work/                    Work, WorkEntry, WorkDetail
│   ├── Experience/              Experience, ExperienceItem
│   ├── Skills/                  Skills, SkillRow, EducationCard
│   ├── Contact/                 Contact, ContactLinks, Footer
│   └── common/                  Section, Logo, DashList, StackLine
├── _constants/                  Site content and settings
│   ├── profile.ts               Name, roles, contact, socials, current roles
│   ├── sections.ts              Nav sections
│   ├── projects.ts              Projects
│   ├── experience.ts            Work history, education, languages
│   ├── skills.ts                Skill groups
│   ├── logo.ts                  Dot-matrix glyphs for the logo
│   ├── intro.ts                 Opening animation timing
│   └── signalField.ts           Animation timing and sizes
├── _hooks/                      useTheme, useActiveSection, useReveal,
│                                useClock, useCopyToClipboard, useSignalField
├── _models/                     TypeScript types for each kind of data
├── _utils/                      Pure helpers: format, cssVar, intro, logo,
│                                signalField
├── assets/                      Images
└── downloads/                   CV PDF
public/                          Served as-is: favicon.svg, og-image.png,
                                 robots.txt, sitemap.xml
```

## Editing content

Content lives in `src/_constants/`, typed by `src/_models/`, so most updates don't touch any component. The first project in `projects.ts` is the one shown open when the page loads. Screenshots and the photo are in `src/assets/`. The downloadable CV is `src/downloads/Enardo_Stefanus_CV.pdf`; replace that file to update it.

## Animation

On load, the letters of the name rise in one by one, then the blue period pops and sends the first three rings across the dot field.

Behind the name, `SignalField` draws a dot-matrix grid on a canvas. Blue rings spread out from random dots, and dots near the cursor light up. The drawing logic lives in `_utils/signalField.ts` and timing values in `_constants/signalField.ts`.

- Draws at most 30 frames a second, with device pixel ratio capped at 2
- Stops when the canvas is off-screen or the tab is hidden
- Follows the theme colors
- When the system asks for reduced motion (on Windows: "Animation effects" off), the rings are replaced by dots fading in and out in place

## Theming

Both themes are CSS variables at the top of `src/index.css` (`--bg`, `--surface`, `--line`, `--fg`, `--muted`, `--subtle`, `--accent`). `tailwind.config.js` maps them to classes like `bg-surface` and `text-accent`. The chosen theme is saved in `localStorage` and applied before first paint.

## Deployment (Vercel)

`vercel.json` sets the install (`bun install`), build (`bun run build`) and output (`dist`) settings, and caches the hashed files in `/assets` for a year.

1. Push this repository to GitHub.
2. On vercel.com, choose Add New → Project and import the repository.
3. Set the project name to `enardo-stefanus`. The name becomes the address, `enardo-stefanus.vercel.app`.
4. Deploy. Every push to the main branch deploys again automatically.

If the project name is taken, the URLs in `index.html`, `public/robots.txt`, `public/sitemap.xml` and `package.json` need to match the name you get.

## Search and link previews

- `index.html` has the description, canonical URL, Open Graph tags for link previews, and a JSON-LD `Person` block that tells search engines who the page is about and links your GitHub, LinkedIn and Instagram.
- `public/og-image.png` is the 1200×630 card shown when the link is shared.
- After the first deploy, add the site in Google Search Console and submit `sitemap.xml` so Google indexes it, and link the site from your LinkedIn, GitHub profile and Instagram bio.
