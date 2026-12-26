# @seithq/kiiz-ui

[![Deploy](https://github.com/seithq/kiiz-ui/actions/workflows/deploy.yml/badge.svg)](https://github.com/seithq/kiiz-ui/actions/workflows/deploy.yml)

The Kiiz Cloud design system (**Бирюза × Орнамент**): pure modern CSS tokens,
semantic components, and a live showcase served at https://ui.kiiz.cloud
alongside standalone CSS bundles (`/kiiz.css`, `/tokens.css`, `/components.css`).

Zero Tailwind, zero shadcn registry, zero utility-class clutter.

## Palette balance (90 / 8 / 2)

- **90% Neutral:** crisp pure white (`#ffffff`) and cool mist (`#f4f8f8`) in
  light mode; neutral obsidian-slate (`#0e1113` / `#151a1d`) in dark mode.
- **8% Turquoise (`--turquoise`):** `#0f766e` (light) / `#2dd4bf` (dark) plus
  the luminous sky-turquoise hero wash (`--hero-gradient`) for atmosphere,
  active tabs, links, focus rings, and `Spinner` / `Loader` / `DeployProgress`.
- **2% Ornament red (`--brand`):** `#c42e25` / `#e05246` with `#f4a59d` inner
  highlight ring for the `BrandMark` (A4 `rx 30`) and tactile landing primary
  pill (`variant="brand"`). Console primary buttons are monochrome; destructive
  actions use cooler crimson (`#be123c` / `#fb7185`) in a calm tinted outline.

## Usage

Install as a package (e.g. from GitHub) and import the stylesheet and components:

```ts
import "@seithq/kiiz-ui/kiiz.css"
import { BrandLogo, Button, StatusBadge, SurfaceCard, Tabs } from "@seithq/kiiz-ui"
```

Or import only tokens / components in pure HTML/CSS apps without React:

```css
@import "@seithq/kiiz-ui/tokens.css";
@import "@seithq/kiiz-ui/components.css";
```

Static single-file bundles are also served at `https://ui.kiiz.cloud/kiiz.css`,
`/tokens.css`, and `/components.css`.

| Export           | What it is                                                                    |
| ---------------- | ----------------------------------------------------------------------------- |
| `BrandLogo`      | A4 `rx 30` emblem + baked Fraunces Soft `F10-M` vector wordmark (`BrandMark`) |
| `Button`         | Pill-first `.kz-btn` (monochrome console, tinted destructive, brand CTA)      |
| `StatusBadge`    | S1 specular-rimmed `.kz-badge` (halo dot, mini-Шимай, diamond, cross, dashed) |
| `SurfaceCard`    | Semantic `<article class="kz-card">` with optional radial sheen               |
| `Tabs`           | T2 floating capsule track `.kz-tabs` with icons, counts, and arrow nav        |
| `Spinner`        | Turquoise `Шимай` curl; inherits button text colour inside `.kz-btn`          |
| `Loader`         | Turquoise `Мүйіз` / `Бұлт-мүйіз` drawing animation                            |
| `DeployProgress` | Turquoise step curls or unrolling felt bar using native CSS `@property --v`   |

## Getting started

Node.js and pnpm are pinned in [mise.toml](mise.toml).

```sh
mise install
mise run packages   # pnpm install
mise run dev        # live showcase at http://localhost:5173
mise run check      # format check, lint and type-check (Vite+)
mise run build      # bundles public/*.css and builds dist/
```

## Layout

```
styles/tokens.css        design tokens, @property --v, and @keyframes kz-* (single source of truth)
styles/base.css          optional base reset and typography helpers (.kz-h1, .kz-code, .kz-tabular)
styles/components.css    imports every component stylesheet in @layer components
styles/kiiz.css          single drop-in stylesheet (@layer tokens, base, components)
src/components/          pure modern CSS + semantic React wrappers
src/lib/cx.ts            zero-dependency class joiner
src/index.ts             package barrel export
src/App.tsx, app.css     the live ui.kiiz.cloud preview site
scripts/bundle-css.ts    flattens styles/ into standalone public/*.css bundles
public/                  favicon assets and 404.html; public/*.css are built, never committed
```

## Deploying

A push to `main` deploys to the Cloudflare Pages project `kiiz-ui`
([deploy.yml](.github/workflows/deploy.yml)); pull requests are checked by
[check.yml](.github/workflows/check.yml).
