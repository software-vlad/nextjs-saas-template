# Contributing

Thanks for your interest in contributing to the Next.js SaaS Starter.

## Getting started

1. Fork the repository and clone your fork.
2. Install dependencies: `npm install`
3. Copy env example (if present) to `.env.local` and fill in values.
4. Run the dev server: `npm run dev`

## Development workflow

- Create a feature branch: `git checkout -b feat/short-description`
- Keep changes focused and small.
- Run `npm run typecheck` and `npm run build` before opening a PR — both must exit 0.
- Run `npm run lint` and fix reported issues.
- Write clear commit messages following [Conventional Commits](https://www.conventionalcommits.org/).

## Pull requests

- Open a PR against `main`.
- Describe the change, motivation, and any breaking changes.
- Include screenshots for UI changes.
- Ensure CI checks pass.

## Code style

- TypeScript strict mode; avoid `any`.
- Use Tailwind utility classes; prefer existing UI components.
- Prefer server components unless client interactivity is required.

## Reporting issues

Open an issue with reproduction steps, expected vs actual behavior, and environment details.
