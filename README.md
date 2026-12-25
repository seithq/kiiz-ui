# kiiz-ui

[![Deploy](https://github.com/seithq/kiiz-ui/actions/workflows/deploy.yml/badge.svg)](https://github.com/seithq/kiiz-ui/actions/workflows/deploy.yml)

The Kiiz design tokens (**Бирюза × Орнамент**) and component registry for the
[shadcn CLI](https://ui.shadcn.com/docs/registry), served at
https://ui.kiiz.cloud alongside standalone pure-CSS bundles at
https://ui.kiiz.cloud/kiiz.css (`/tokens.css` + `/components.css`). Apps copy
components into their own code, so nothing here is a runtime dependency.

## Palette balance (90 / 8 / 2)

- **90% Neutral:** crisp pure white (`#ffffff`) and cool mist (`#f4f8f8`) in
  light mode; neutral obsidian-slate (`#0e1113` / `#151a1d`) in dark mode.
- **8% Turquoise (`--turquoise`):** `#0f766e` (light) / `#2dd4bf` (dark) plus
  the luminous sky-turquoise hero wash (`--hero-gradient`) for atmosphere,
  active tabs, selected tiers, links, and the `Spinner` / `Loader` /
  `DeployProgress` ornament motion.
- **2% Ornament red (`--brand`):** `#c42e25` / `#b3261e` for the `BrandMark`
  tile (white Мүйіз on a soft-rounded `rx 30` badge) and tactile landing
  primary pill (`variant="brand"`). Console dark mode uses a calm monochrome
  paper-white primary action (`--primary: #f5f6f7`).

## Using the registry

Add the registry to the app's `components.json`:

```json
"registries": {
  "@kiiz": "https://ui.kiiz.cloud/r/{name}.json"
}
```

Then add components by name:

```sh
pnpm dlx shadcn@latest add @kiiz/button @kiiz/status-badge @kiiz/surface-card @kiiz/tabs
```

For pure modern CSS sites without Tailwind (such as `kiiz.cloud`), import or
sync `public/kiiz.css` (or `public/tokens.css` + `public/components.css`
separately), generated from the same `src/index.css` and `registry/new-york/ui/*.css`
sources by `scripts/theme.ts`. Core components (`brand-logo`, `button`,
`status-badge`, `surface-card`, `tabs`) author their styles in cascade-layered
pure CSS (`@layer components`, native nesting, `color-mix()`), keeping HTML and
JSX free of utility-class clutter.

The components use the Kiiz design tokens (colours, type styles, radii, the
`kz-*` motion), and each one brings `@kiiz/theme`, which writes them into the
app's stylesheet (`tailwind.css` in `components.json`). To take changed tokens,
run `shadcn add @kiiz/theme` and then run the app's formatter. The theme
doesn't load fonts (apps load `Literata`, `Inter`, and `JetBrains Mono`) or
style the page (`body`, `@layer base`).

Every component brings `@kiiz/utils`, which is the app's `lib/utils.ts`. Keep
that file to `cn()` alone so taking the Kiiz one loses nothing.

Accessible names are props, in Russian by default; an app in another language
passes its own sentences (`label`, `failedLabel`, `doneLabel`).

| Item              | What it is                                                                         |
| ----------------- | ---------------------------------------------------------------------------------- |
| `utils`           | `cn()` that keeps the Kiiz type styles (`text-h1`) next to colours                 |
| `theme`           | The **Бирюза × Орнамент** design tokens and `kz-*` motion (+ `public/tokens.css`)  |
| `brand-logo`      | `BrandMark` (A4 `rx 30` tile) and `BrandLogo` with baked Fraunces Soft wordmark    |
| `button`          | `Button` and `buttonVariants` (console monochrome + tactile `brand` pill)          |
| `status-badge`    | `StatusBadge` (`ready`, `warning`, `error`, `info`, `neutral`) with shape + text   |
| `surface-card`    | `SurfaceCard` hairline panels with optional `turquoise` / `coral` radial sheen     |
| `tabs`            | Accessible single-row capsule `Tabs` with elevated pill, icons, counts & arrow nav |
| `spinner`         | `Spinner`: a short wait; in a button, inherits the button's colour                 |
| `loader`          | `Loader`: a section's or the app's first load, the horn or the cloud               |
| `deploy-progress` | `DeployProgress`: a long process, as steps or a bar                                |

## Getting started

Node.js and pnpm are pinned in [mise.toml](mise.toml).

```sh
mise install
mise run packages   # pnpm install
mise run dev        # the preview site
mise run check      # format check, lint and type-check (Vite+)
mise run build      # builds public/r, public/tokens.css, and dist
```

## Layout

```
registry.json                 the registry: one item per component
registry/new-york/ui/         components (registry:ui)
registry/new-york/lib/        utils (registry:lib), "@/lib/*" in this repo
src/index.css                 the design tokens (single source of truth) and preview styles
scripts/theme.ts              builds public/r/theme.json and public/tokens.css from src/index.css
src/                          the preview site: App.tsx demos each item
public/                       icons and 404.html; public/r and public/tokens.css are built, never committed
wrangler.jsonc                the Cloudflare Pages project
```

## Adding a component

1. Put the source in `registry/new-york/ui/<name>.tsx`. Import `cn` from
   `@/lib/utils`.
2. Add an item to [registry.json](registry.json) with its files, its npm
   `dependencies`, and `registryDependencies`: `@kiiz/<name>` for Kiiz items
   (`@kiiz/theme` if it uses the tokens), the bare name for stock shadcn ones.
3. Add a demo to [src/App.tsx](src/App.tsx) and a row to the table above.
4. `mise run build`, then try it from another app against `mise run preview`,
   with `@kiiz` pointed at `http://localhost:4173/r/{name}.json`.

## Changing the tokens

Change [src/index.css](src/index.css): its `:root`, `.dark`, `@theme inline`
and `@utility` blocks build both `public/r/theme.json` and `public/tokens.css`.
Write them in the shapes the shadcn CLI can install and update in place: colours
in `:root`/`.dark`, everything Tailwind reads in `@theme inline` (with the
keyframes inside it), utilities flat. `@property`, a plain or `static` `@theme`,
or an at-rule nested in a utility stop the build.

## Deploying

A push to main deploys to the Cloudflare Pages project `kiiz-ui`
([deploy.yml](.github/workflows/deploy.yml)); pull requests are checked by
[check.yml](.github/workflows/check.yml).
