# AGENTS.md

This file provides guidance to coding agents working in this repository.

`@squonk/mui-theme` is the Material UI theme for Squonk products, published to npm. It is the home of
the Squonk brand design language: design tokens, themed MUI components (light and dark) and the design
gallery.

## Repository layout

This package has its own git repository (InformaticsMatters/squonk-react-mui-theme). It is usually
checked out as `libs/theme` inside the `squonk-frontend` pnpm-workspace monorepo, a **separate**
repository with a different remote. There, pnpm's `link-workspace-packages` links this package into the
apps, so local theme edits show up in them without publishing.

## Commands

Run from this package's directory, with pnpm.

- `pnpm build`: build `dist/` with tsdown (`pnpm start` watches).
- `pnpm tsc`: typecheck only.
- `pnpm lint` / `pnpm format`: ESLint with `--max-warnings=0`, so any warning fails.

## Releases

- **Conventional commits** are required: `semantic-release` drives versioning (`release.config.js`).
- Pushes to `dev` publish `X.Y.Z-dev.N` prereleases on the npm `dev` tag; pushes to `main` publish
  stable releases on `latest`.
- Apps take `-dev.N` builds on their own `dev` branches; production stays on stable releases.

## Agent skills

### Issue tracker

Issues live in this repository's GitHub Issues; app-code work is filed in the app's repository and
attached as a cross-repo sub-issue. See `docs/agents/issue-tracker.md`.

### Triage labels

Triage uses the five canonical engineering-skill labels. See `docs/agents/triage-labels.md`.

### Domain docs

Domain documentation uses a single-context layout. See `docs/agents/domain.md`.
