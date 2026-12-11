# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
pnpm dev            # vp dev: Vite dev server with HMR
pnpm build          # vp build: production bundle (no type check; run pnpm check)
pnpm check          # vp check: oxfmt check + oxlint (type-aware) + type check — what CI runs
pnpm lint           # vp lint: oxlint only
pnpm format         # vp fmt: format with oxfmt
pnpm type-check     # type check only
pnpm preview        # serve the production build locally
pnpm lint:actions   # zizmor audit of .github/ (needs gh auth)
pnpm actions:up     # bump SHA-pinned GitHub Actions (7-day cooldown) then audit
pnpm run deploy     # check, build, push dist/ to gh-pages (manual; `pnpm deploy` is a pnpm builtin)
```

Package manager is pnpm (pinned in `packageManager`); Node version is in `.nvmrc`.

There are no tests configured yet.

## Architecture

React 19 + TypeScript 6 SPA, built with Vite+ (`vite-plus`). `vite` is aliased to `@voidzero-dev/vite-plus-core` through a pnpm override in `pnpm-workspace.yaml`, and `vite.config.ts` imports `defineConfig` from `vite-plus`. `pnpm build` does not type-check, so run `pnpm check` (CI does) to catch TypeScript errors.

### Path aliases

`@/*` maps to `src/*` (defined in `tsconfig.app.json` `paths`, resolved by the built-in `resolve.tsconfigPaths: true` in `vite.config.ts`).

```ts
import { Foo } from '@/components/Foo'; // resolves to src/components/Foo
```

### TypeScript strictness

`tsconfig.app.json` enforces `noUnusedLocals`, `noUnusedParameters`, and `erasableSyntaxOnly` on top of the defaults. `skipLibCheck: true` is set, so only project source is checked.

### Styling

Global CSS variables for light/dark theming live in `src/index.css`. Component-scoped styles use plain `.css` files imported directly into the component file.

### Formatting and linting

oxfmt and oxlint replace Prettier and ESLint; both are configured in `vite.config.ts` (`fmt` and `lint` blocks), not in separate config files. oxfmt sorts imports and Tailwind classes. oxlint is type-aware and enforces named exports (`import/no-default-export`, off only for `*.config.*`), top-level `import type`, and react/jsx-a11y rules under `src/`.

### Git hooks

`.vite-hooks/` (installed by `vp config` on `pnpm install`): pre-commit runs `vp staged` (`vp check --fix` on staged files, zizmor on staged workflows), commit-msg runs commitlint with Conventional Commits.
