# Stang's Hot Dogs & Sausages — Website · V2

> An editorial, agency-grade redesign for **Stang's**, a neighborhood hot-dog counter inside The Village at Corte Madera, CA.  
> Built like a steeped-in tradition.

This repo is the production-ready **Next.js 15** rebuild of the Stang's marketing site. It trades the generic SaaS-landing tropes (pill buttons, blur orbs, glassmorphism) for a **"Smoked & Cured"** palette and a brutalist **deli-ticket grid** — the feel of an Eater piece written on butcher paper.

---

## Table of contents

- [Why this exists](#why-this-exists)
- [Design direction](#design-direction)
- [Tech stack](#tech-stack)
- [Sections](#sections)
- [Quick start](#quick-start)
- [Project structure](#project-structure)
- [Design system](#design-system)
- [Deployment](#deployment)
- [What we're explicitly rejecting](#what-were-explicitly-rejecting)
- [Status & verification](#status--verification)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## Why this exists

Stang's is a cult favorite among Bay Area hot-dog people. The original web presence didn't reflect the love for the place. V1 of this site was built clean; **V2 leans editorial** — large display headlines, serif body, hover-reveal photography, and a takeaway-counter rhythm.

The point isn't to be fancy. The point is to feel like an actual physical place.

---

## Design direction

### Palette · Smoked & Cured

| Token | Hex | Role |
|------|-----|------|
| `charred` | `#1A1918` | primary background on dark sections, typography on light |
| `butcher` | `#F2ECE4` | paper / canvas for light sections |
| `oxblood` | `#8C271E` | accents, CTAs, hot-dog flashbacks |
| `stone` | `#C4862B` | mustard highlights, hover details |

No neon green. No McDonald's red. Warm, savory, slightly bitter — like the place itself.

### Typography

- **Bricolage Grotesque** (display) — oversized, tight-tracked, used for headlines & section ledes
- **Newsreader** (serif body) — read-long passages, manifestos, menus
- **JetBrains Mono** (micro-copy) — eyebrow labels, ticks, time codes

### Grid

- 1px brutalist deli-ticket borders everywhere
- Sharp rectangles only
- Big strings of whitespace as editorial rest
- Photography crops bleed when it counts, sit tight when it doesn't

---

## Tech stack

- **[Next.js 15](https://nextjs.org)** with the App Router and **static export** (`output: 'export'`)
- **[TypeScript 5](https://www.typescriptlang.org)** in strict mode
- **[Tailwind CSS v4](https://tailwindcss.com)** (theme tokens for the Smoked & Cured palette + native font stack)
- **[Framer Motion](https://www.framer.com/motion/)** for editorial entrance animations — restrained, never sparkly
- **[lucide-react](https://lucide.dev)** for line-icons only when typography can't carry the weight
- **Google Fonts**: Bricolage Grotesque, Newsreader, JetBrains Mono

---

## Sections

```
<Navbar />          ← sticky with thick cream → charred underline on scroll
<Hero />            ← macro hot-dog photo + oversized headline + pulled quote
<Marquee />         ← "Smoked Daily · Since '82 · Corte Madera · …" ticker
<Manifesto />       ← dropcap intro to the place + sign-off line
<Menu />            ← 3 categories (Signature Dogs · Sausages · Plant-Forward)
                      with hover-reveal photo pane on the right
<Build />           ← 4-step "Build Your Dog" with extreme-scale numerals
<Counter />         ← "The Counter" story + opening hours in a deli-ticket table
<Press />           ← paraphrased press quotes in editorial pull-quote style
<Gallery />         ← 4-up photography, hard-bordered cells
<Visit />           ← live Google Maps iframe + address card
<FAQ />             ← accordion, single-open, no library
<Final />           ← oxblood full-bleed CTA
<Footer />          ← editorial colophon
<StickyMobileCTA /> ← bottom-anchored Call / Visit pair (mobile only)
```

---

## Quick start

```bash
# Node 20 recommended (see .nvmrc)
npm install

# Dev server
npm run dev          # → http://localhost:3000

# Production build (static export → ./out)
npm run build

# Serve the static export
npm run serve        # → http://localhost:3000  (uses npx serve)

# Health-check passes
npm run lint
npx tsc --noEmit
```

Requirements: **Node 20+**, npm 10+. The repo ships a `.nvmrc`.

---

## Project structure

```
stangs-website-V2/
├── app/
│   ├── layout.tsx        ← fonts, metadata, providers
│   ├── page.tsx          ← single-page assembly of all sections
│   ├── globals.css       ← Tailwind v4 theme + design tokens
│   ├── data/
│   │   └── siteData.ts   ← all content (hours, menu, FAQ, press, gallery…)
│   ├── components/
│   │   ├── Navbar.tsx
│   │   └── StickyMobileCTA.tsx
│   └── sections/
│       ├── Hero.tsx
│       ├── Marquee.tsx
│       ├── Manifesto.tsx
│       ├── Menu.tsx
│       ├── Build.tsx
│       ├── Counter.tsx
│       ├── Press.tsx
│       ├── Gallery.tsx
│       ├── Visit.tsx
│       ├── FAQ.tsx
│       ├── Final.tsx
│       └── Footer.tsx
├── lib/
│   └── utils.ts          ← `cn()` (clsx + tailwind-merge)
├── .github/              ← issue templates, PR template, CI
├── LICENSE               ← MIT
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── .editorconfig
├── .nvmrc
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs
└── package.json
```

---

## Design system

Tailwind v4 theme tokens defined in `app/globals.css`. Use these names anywhere — don't reach for raw hex:

```
bg-charred        text-butcher
bg-butcher        text-charred
bg-oxblood        text-oxblood
bg-stone          text-stone
bg-parchment
border-charred    border-butcher/20 …
```

The four brand fonts load once via `next/font` in `app/layout.tsx` and are exposed as Tailwind families (`font-display`, `font-serif`, `font-mono`).

---

## Deployment

The site **static-exports** to `./out` on `npm run build`. Drop it anywhere static:

| Platform | What to do |
|---|---|
| **Vercel** | Connect the repo, framework preset = Next.js. Build & output settings read automatically. |
| **Netlify** | Connect the repo. Build cmd `npm run build`, publish dir `out`. |
| **Cloudflare Pages** | Build cmd `npm run build`, output dir `out`. |
| **S3 + CloudFront** | `aws s3 sync out/ s3://stangs/ --delete` then invalidate `/`. |
| **Any static server** | `npx serve out -l 3000` (already wired up as `npm run serve`). |

No Node runtime needed in production. No env vars required.

---

## What we're explicitly rejecting

This is an **opinionated** design. PRs that add any of the following will be requested to change:

- ❌ Pill-shaped buttons (`rounded-full`) on primary CTAs
- ❌ Glassmorphism (`backdrop-blur` for chrome surfaces)
- ❌ Decorative glow-blob gradients masquerading as background
- ❌ Soft fluffy drop-shadows on default surfaces
- ❌ Emoji-as-icons in place of typography
- ❌ Lorem Ipsum anywhere on screen

If a feature genuinely needs rounded corners (e.g. a small chip), use **integer radii (`rounded-sm`, `rounded`)** — never `rounded-full` — and pair with a 1px border in a token color.

---

## Status & verification

- ✅ TypeScript: clean (`tsc --noEmit`)
- ✅ Production build: clean static export (≈ 740 KB of JS+CSS gzipped)
- ✅ Live preview: `npm run serve` → `http://localhost:3000`
- ⚠️ Some content is currently marked `unverified` in `app/data/siteData.ts` — verify with the owner before publishing:
  - Exact menu items & descriptions
  - Prices
  - Hours of operation
  - Photography rights for the gallery
  - Press attribution

---

## Roadmap

- [ ] Real photography pass: licensed macro shots of the dogs, the smoker, the counter
- [ ] Instagram feed block (embed via `@stangs.cortemadera`)
- [ ] Online pre-order deep link integration (Square, Toast, etc.)
- [ ] Multilingual (Spanish — Corte Madera's bilingual audience)
- [ ] Open-graph image generator (currently static fallback)

See [issues](../../issues) for current backlog.

---

## Contributing

Read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening a PR.

---

## License

[MIT](./LICENSE) · © 2026 Oliver Raggio

The site is for **Stang's Hot Dogs & Sausages**, The Village at Corte Madera, CA. All trademarks belong to their respective owners.
