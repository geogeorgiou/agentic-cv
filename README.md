# agentic-cv

Personal CV site: React 19 + TypeScript, built with [Vite+](https://viteplus.dev) and deployed to GitHub Pages.

## Setup

Requires Node from `.nvmrc` (24.22.3) and pnpm (version pinned in `packageManager`; Corepack or a recent pnpm will switch to it).

```bash
pnpm install   # also installs the Git hooks (vp config)
pnpm dev
```

## Scripts

| Command                 | What it does                                           |
| ----------------------- | ------------------------------------------------------ |
| `pnpm dev`              | Dev server with HMR                                    |
| `pnpm build`            | Production bundle in `dist/`                           |
| `pnpm preview`          | Serve the production build                             |
| `pnpm check`            | Format check, lint and type check (what CI runs)       |
| `pnpm lint`             | oxlint only                                            |
| `pnpm format`           | Format with oxfmt                                      |
| `pnpm type-check`       | Type check only                                        |
| `pnpm lint:actions`     | Audit GitHub Actions with zizmor (needs `gh auth`)     |
| `pnpm actions:up`       | Bump SHA-pinned actions (7-day cooldown), then audit   |
| `pnpm actions:outdated` | List action updates without applying them              |
| `pnpm run deploy`       | Check, build and push `dist/` to the `gh-pages` branch |

Use `pnpm run deploy`, not `pnpm deploy`: the latter is a built-in pnpm command.

## Tooling

- Format, lint and staged-file rules all live in `vite.config.ts` (`fmt`, `lint`, `staged`).
- Git hooks live in `.vite-hooks/`: pre-commit runs `vp staged`, commit-msg runs commitlint (Conventional Commits).
- CI (`.github/workflows/ci.yml`) runs `pnpm check` and `pnpm build`; `zizmor.yml` audits workflows. Dependabot bumps actions weekly.
