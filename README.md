# kiiz-ui

[![Deploy](https://github.com/seithq/kiiz-ui/actions/workflows/deploy.yml/badge.svg)](https://github.com/seithq/kiiz-ui/actions/workflows/deploy.yml)

The Kiiz components as a [shadcn registry](https://ui.shadcn.com/docs/registry),
served at https://ui.kiiz.cloud with a preview of each component. Apps copy
components into their own code with the shadcn CLI, so nothing here is a
runtime dependency.

## Using the registry

Add the registry to the app's `components.json`:

```json
"registries": {
  "@kiiz": "https://ui.kiiz.cloud/r/{name}.json"
}
```

Then add components by name:

```sh
pnpm dlx shadcn@latest add @kiiz/button
```

The components use the Kiiz design tokens (colours, type styles, radii, the
`kz-*` motion), and each one brings `@kiiz/theme`, which writes them into the
app's stylesheet (`tailwind.css` in components.json): the colours in `:root`
and `.dark`, the rest in `@theme inline`, the keyframes and the `kz-bar-*` and
`stroke-round` utilities. The app keeps no copy of its own. Adding a
component writes only the tokens the stylesheet lacks; to take a changed
token, run `shadcn add @kiiz/theme`, which overwrites them with the
registry's. Either changes nothing when they're already the same. Run the
app's formatter afterwards; the CLI's indentation is its own. The theme doesn't load fonts (the app loads Inter and JetBrains Mono)
or style the page (`body`, `@layer base`).

Every component brings `@kiiz/utils`, which is the app's `lib/utils.ts`. If
the app's file differs, the CLI asks before overwriting it (the default is
no). Keep that file to `cn()` alone, so taking the Kiiz one loses nothing.

Accessible names are props, in Russian by default; an app in another
language passes its own sentences (`label`, `failedLabel`, `doneLabel`).

| Item              | What it is                                                                 |
| ----------------- | -------------------------------------------------------------------------- |
| `utils`           | `cn()` that keeps the Kiiz type styles (`text-h1`) next to colours         |
| `theme`           | The design tokens and the `kz-*` motion, written into the app's stylesheet |
| `button`          | `Button` and `buttonVariants`                                              |
| `spinner`         | `Spinner`: a short wait; in a button, the button's colour                  |
| `loader`          | `Loader`: a section's or the app's first load, the horn or the cloud       |
| `deploy-progress` | `DeployProgress`: a long process, as steps or a bar                        |

## Getting started

Node.js and pnpm are pinned in [mise.toml](mise.toml).

```sh
mise install
mise run packages   # pnpm install
mise run dev        # the preview site
mise run check      # format check, lint and type-check
mise run build      # the registry into public/r, then the site into dist
```

## Layout

```
registry.json                 the registry: one item per component
registry/new-york/ui/         components (registry:ui)
registry/new-york/lib/        utils (registry:lib), "@/lib/*" in this repo
src/index.css                 the design tokens (the theme item) and the preview's stylesheet
scripts/theme.ts              builds the theme item from src/index.css, after shadcn build
src/                          the preview site: App.tsx demos each item
public/                       icons and 404.html; public/r is built, not committed
wrangler.jsonc                the Cloudflare Pages project
```

## Adding a component

1. Put the source in `registry/new-york/ui/<name>.tsx`. Import `cn` from
   `@/lib/utils`. To start from a stock shadcn component, run
   `pnpm exec shadcn add <name>`, which writes it there. Stock components now
   import `cn` from the `cn` npm package: change that to `@/lib/utils`, and
   remove `cn` from package.json if nothing else uses it.
2. Add an item to [registry.json](registry.json) with its files, its npm
   `dependencies`, and `registryDependencies`: `@kiiz/<name>` for Kiiz items
   (`@kiiz/theme` if it uses the tokens, as they all do), the bare name for
   stock shadcn ones.
3. Add a demo to [src/App.tsx](src/App.tsx) and a row to the table above.
4. `mise run build`, then try it from another app against
   `mise run preview`, with `@kiiz` pointed at `http://localhost:4173/r/{name}.json`.

## Changing the tokens

Change [src/index.css](src/index.css): its `:root`, `.dark`, `@theme inline`
and `@utility` blocks are the `theme` item, so the preview and the apps get
the same tokens. Write them in the shapes the shadcn CLI can install and
update in place: colours in `:root`/`.dark`, everything Tailwind reads in
`@theme inline` (with the keyframes inside it), utilities flat. `@property`,
a plain or `static` `@theme`, or an at-rule nested in a utility stop the
build, since the CLI either can't write them or writes them again on every
`add`. Gate a utility in the component instead (`supports-[…]:`), and
register a custom property from the component (`CSS.registerProperty`, as
`deploy-progress` does).

## Deploying

A push to main deploys to the Cloudflare Pages project `kiiz-ui`
([deploy.yml](.github/workflows/deploy.yml)); pull requests are checked by
[check.yml](.github/workflows/check.yml). The one-time setup (the Pages
project, the `ui.kiiz.cloud` domain and the two repo secrets) is at the top of
deploy.yml.
