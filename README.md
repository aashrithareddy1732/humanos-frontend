# HumanOS

Frontend-only university presentation project inspired by a futuristic human performance operating system. Built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, Recharts, React Router, and Lucide React.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Demo login

- Email: `demo@humanos.app`
- Password: `demo123`

All content, metric changes, integrations, and assistant replies are simulated locally. There is no backend, authentication service, database, AI service, or health integration.

## Quality checks

```bash
npm run lint
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Deployment

Deploy the `dist/` directory to Netlify, Vercel, GitHub Pages, Cloudflare Pages, or another static host. Configure the host to rewrite unknown routes to `index.html` so React Router routes work on refresh. Typical settings:

- Build command: `npm run build`
- Output directory: `dist`
- Node version: 20 or newer

## Project structure

```text
src/
  components/   Reusable navigation, metric, avatar, chart, and score UI
  data/         Local mock data
  pages/        Landing, auth, dashboard, and feature pages
  types/        Shared TypeScript interfaces
```
