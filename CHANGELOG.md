# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2026-12-23

### Added

- Initial Next.js 14 SaaS starter template with App Router.
- Landing, pricing, login, signup, dashboard, and settings pages.
- Reusable UI components: Button, Card, Input, Modal.
- AuthProvider and `useRequireAuth` hook for client-side mock auth.
- Theme provider with light/dark toggle.
- Sidebar and user menu components.
- Tailwind CSS, TypeScript, and ESLint configuration.
- CHANGELOG.md and CONTRIBUTING.md.
- Polished README with badges, quick start, env vars, deployment, and project structure.

### Changed

- README rewritten with professional structure and badges.

### Fixed

- Typecheck (`tsc --noEmit`) now exits clean.
- Production build (`next build`) now exits clean.
