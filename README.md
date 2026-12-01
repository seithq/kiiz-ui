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

The components use the Kiiz design tokens (colours, type styles, radii). The
app's stylesheet needs them, as the console's and kiiz.cloud's have;
[src/index.css](src/index.css) is the reference.

Every component brings `@kiiz/utils`, which is the app's `lib/utils.ts`. If
the app's file differs, the CLI asks before overwriting it (the default is
no). Keep that file to `cn()` alone, so taking the Kiiz one loses nothing.

| Item     | What it is                                                         |
| -------- | ------------------------------------------------------------------ |
| `utils`  | `cn()` that keeps the Kiiz type styles (`text-h1`) next to colours |
| `button` | `Button` and `buttonVariants`                                      |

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
   `dependencies`, and `registryDependencies`: `@kiiz/<name>` for Kiiz items,
   the bare name for stock shadcn ones.
3. Add a demo to [src/App.tsx](src/App.tsx) and a row to the table above.
4. `mise run build`, then try it from another app against
   `mise run preview`, with `@kiiz` pointed at `http://localhost:4173/r/{name}.json`.

## Deploying

A push to main deploys to the Cloudflare Pages project `kiiz-ui`
([deploy.yml](.github/workflows/deploy.yml)); pull requests are checked by
[check.yml](.github/workflows/check.yml). The one-time setup (the Pages
project, the `ui.kiiz.cloud` domain and the two repo secrets) is at the top of
deploy.yml.
