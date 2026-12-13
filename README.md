# Sourav Jana — Engineering Portfolio

A responsive personal portfolio built with React, TypeScript, and Vite. It presents experience, projects, skills, recognition, competitive programming profiles, and contact information in a dark, telemetry-inspired interface.

## Features

- Responsive layout with dark and light themes
- Filterable project cards with expandable technical notes and optional repository links
- Experience timeline with impact and technical views, including TCS awards
- Competitive programming ratings linked to CodeChef and LeetCode profiles
- Animated impact metrics and reversible scroll reveals
- Scroll and number animations respect reduced-motion preferences
- Contact actions with clipboard and mailto support

## Requirements

- Node.js 18 or newer
- npm

## Getting started

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Deployment

The site is published with GitHub Pages at <https://sj-15.github.io/sourav-jana-portfolio/>. A GitHub Actions workflow builds and deploys the site whenever a change is pushed to `master`; it can also be started manually from the Actions tab.

## Build and preview

```bash
npm run build
npm run preview
```

## Project structure

```text
public/
  Sourav_Jana_Resume.pdf
src/
  components/     Shared portfolio components
  data/resume.ts  Profile, experience, projects, links, and credentials
  App.tsx         Page sections and interactions
  main.tsx        Application entry point
  styles.css      Global styles, themes, and responsive layout
```

Update `src/data/resume.ts` to edit portfolio content, including profile URLs and optional project repository links. The resume PDF is stored in `public/` and served as a static asset.
