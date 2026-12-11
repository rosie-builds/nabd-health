# Nabd — Egypt's healthcare talent network

A bilingual (English / Egyptian Arabic) directory and hiring platform for Egyptian healthcare talent, built as a portfolio demo with Next.js.

**Live demo:** https://rosie-builds.github.io/nabd-health/

> Every person, hospital, clinic, job, salary and figure on the site is fictional sample data created for a design portfolio. No real hospital, doctor, licence, certification or vacancy is represented. Applications and interview requests are simulated and are not sent anywhere.

## What it does

- **Talent directory** — 14 doctor and nurse profiles with specialty, city, years of experience, availability, skills and shift preferences. Search and filters run entirely client-side.
- **Profile pages** — generated for every professional at build time, with an interview request flow (simulated).
- **Facility pages** — six hospitals, clinics and medical centers with departments and their open roles.
- **Job board** — 12 roles with filters for specialty, city and contract type, plus an application dialog (simulated, returns a reference number).
- **For facilities** — how posting and shortlisting works, FAQ accordion, and a demo post-a-role form.
- **Bilingual** — a header toggle switches the whole site between English and Egyptian Arabic, flips the document to RTL and persists the choice.
- **PWA** — web manifest, maskable icons and a service worker that precaches the shell and serves it offline.

## Screenshots

Captured from the live site at 1440px and 390px.

**Home, English, desktop**

![Home page in English at 1440px](screenshots/home-en-desktop.jpg)

**Home, Arabic, desktop (full RTL)**

![Home page in Arabic at 1440px, right to left](screenshots/home-ar-desktop.jpg)

**Home, English, mobile**

![Home page in English at 390px](screenshots/home-en-mobile.jpg)

**Home, Arabic, mobile**

![Home page in Arabic at 390px](screenshots/home-ar-mobile.jpg)

**Talent directory — search, filters and availability**

![Talent directory with filter bar and profile cards](screenshots/talent-desktop.jpg)

**Profile page with interview request**

![Doctor profile page](screenshots/profile-desktop.jpg)

**Facilities directory**

![Facilities directory](screenshots/facilities-desktop.jpg)

**Job board**

![Open roles page](screenshots/jobs-desktop.jpg)

**For facilities — steps, features, FAQ and post-a-role form**

![For facilities page](screenshots/for-facilities-desktop.jpg)

## Stack

- Next.js 15 (App Router, `output: "export"`, deployed to GitHub Pages)
- React 19, TypeScript
- framer-motion for scroll reveals, staggered grids, counters, hover and page transitions; all of it respects `prefers-reduced-motion`
- next/font: Manrope (Latin) and IBM Plex Sans Arabic
- Hand-written CSS with logical properties, so RTL works without a second stylesheet
- All imagery generated for this project; no stock photos and no real brand marks

## Run locally

```bash
npm install
npm run dev
```

Static build (writes `out/`):

```bash
npm run build
```

The production build uses the `/nabd-health` base path to match GitHub Pages. To preview the export locally, serve `out/` from a directory named `nabd-health`:

```bash
mkdir -p /tmp/preview && ln -s "$PWD/out" /tmp/preview/nabd-health
cd /tmp/preview && python3 -m http.server 4321
# http://127.0.0.1:4321/nabd-health/
```

## Structure

```
app/                 routes (home, talent, facilities, jobs, for-facilities)
app/talent/[slug]/   profile pages (generateStaticParams)
app/facilities/[slug]/
components/          header, footer, cards, dialogs, motion helpers
lib/copy/            English and Arabic dictionaries (typed, both complete)
lib/data.ts          demo dataset and lookups
public/sw.js         service worker
public/manifest.webmanifest
scripts/shoot.mjs    headless screenshot + interaction check
```

## Notes

- The deploy branch is `gh-pages`; `.nojekyll` is recreated after every build so Next's `_next` folder is served.
- Screenshots in this repo were captured from the built export at 1440px and 390px.
