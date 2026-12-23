# Next.js SaaS Starter

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Build](https://img.shields.io/badge/build-passing-brightgreen)](#)
[![Typecheck](https://img.shields.io/badge/typecheck-passing-brightgreen)](#)

> A production-ready Next.js 14 SaaS starter with App Router, TypeScript, Tailwind CSS, mock auth, theme toggle, and reusable UI components.

## Features

- Next.js 14 App Router with TypeScript
- Tailwind CSS styling with dark/light theme toggle
- Mock authentication (AuthProvider + `useRequireAuth`)
- Reusable UI kit: Button, Card, Input, Modal
- Responsive sidebar + user menu
- Landing, pricing, login, signup, dashboard, settings pages
- ESLint + strict TypeScript config
- Clean `npm run typecheck` and `npm run build`

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5 (strict) |
| Styling | Tailwind CSS 3 |
| UI | React 18 |
| Theme | next-themes |
| Icons | lucide-react |
| Utils | clsx, tailwind-merge |
| Tooling | ESLint, PostCSS |

## Screenshots

<!-- Replace with real screenshots -->
![Landing](./docs/screenshots/landing.png)
![Dashboard](./docs/screenshots/dashboard.png)
![Settings](./docs/screenshots/settings.png)

## Quick start

```bash
git clone https://github.com/software-vlad/nextjs-saas-template.git
cd nextjs-saas-template
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment variables

This template uses mock authentication and ships with zero required environment variables — nothing to configure to run locally.

| Variable | Description | Required | Default |
| --- | --- | --- | --- |
| — | — | — | — |

If you wire up a real auth provider later, add keys here and copy `.env.example` to `.env.local` when present.

## Deployment (Vercel)

1. Push to GitHub.
2. Import the repo in [Vercel](https://vercel.com/new).
3. Set environment variables in the Vercel dashboard.
4. Deploy — Vercel auto-detects Next.js.

Or via CLI:

```bash
npm i -g vercel
vercel
```

## Project structure

```
nextjs-saas-template/
├── src/
│   ├── app/            # App Router routes
│   ├── components/     # UI + feature components
│   ├── hooks/          # React hooks
│   └── lib/            # Utilities
├── public/
├── tailwind.config.ts
├── next.config.mjs
└── package.json
```

## Keywords

nextjs, saas, starter, template, typescript, tailwind, app-router, dashboard, authentication, dark-mode

## License

MIT
