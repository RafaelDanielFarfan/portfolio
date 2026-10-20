# Portfolio

Personal portfolio of Rafael Daniel: **Full Stack Developer** and **QA Automation Engineer**.

**Live:** [rafaeldanielfarfan.github.io/portfolio](https://rafaeldanielfarfan.github.io/portfolio/)

## What it does

- Switches between two profiles (Full Stack and QA Automation). Each one changes the intro, the projects, the highlighted skills and the CV that is downloaded.
- Bilingual: Spanish and English, remembered between visits.
- Responsive, with a mobile menu, and a monochrome design.

## Stack

Next.js (static export), React, TypeScript. Content lives in [`lib/content.ts`](lib/content.ts), so adding a project is one entry there.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint     # type check
npm run build    # static site in out/
```

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages with the workflow in [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).
