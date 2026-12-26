# kiiz-ui rules

This repository is the `@seithq/kiiz-ui` design system package (pure modern CSS
tokens, semantic components, and the live showcase at https://ui.kiiz.cloud).
Apps (`kiiz.cloud`, `kiiz`) import styles and components directly from it rather
than copying files through a registry. Keep [README](README.md) accurate when a
change alters what it describes.

## Commands

```bash
mise install          # Node.js and pnpm, pinned in mise.toml
mise run packages     # pnpm install
mise run dev          # the preview site
mise run check        # format check, lint and type-check (Vite+)
mise run build        # bundle public/*.css, type-check, and build dist/
mise run preview      # serve dist/
```

Before finishing a change, `mise run check` and `mise run build` must pass.

## Rules

- The repository is public: no secrets, internal URLs, or product/API logic.
- Pure modern CSS only — no Tailwind CSS, no shadcn registry, no utility-class
  soup. Author tokens in `styles/tokens.css` (`@layer tokens`) and component
  styles in `src/components/<name>.css` (`@layer components`) using standard CSS
  (native nesting, `color-mix()`, `@property`, `prefers-reduced-motion`,
  `forced-colors`).
- Use `cx()` from `src/lib/cx.ts` to join class names — do not add `clsx`,
  `tailwind-merge`, or `class-variance-authority`.
- Export every new component from `src/index.ts`, import its stylesheet in
  `styles/components.css`, list it in `scripts/bundle-css.ts`, and add a demo in
  `src/App.tsx`.
- Accessible names come from props with Russian defaults; components import
  nothing from an app (no i18n).
- `public/tokens.css`, `public/components.css`, and `public/kiiz.css` are built
  artifacts — never commit them.
- Versions are pinned in `mise.toml` (Node.js, pnpm) and `pnpm-workspace.yaml`
  (Vite+). Never relax pnpm's `minimumReleaseAge` or add to `allowBuilds`
  without asking.
- Deploys go through GitHub Actions on a push to `main`; don't run
  `pnpm run deploy` or Wrangler against Cloudflare unless asked.
