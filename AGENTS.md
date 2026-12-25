# kiiz-ui rules

This repository is the Kiiz component registry for the shadcn CLI, served at
https://ui.kiiz.cloud with a preview site. Apps (the console, kiiz.cloud) add
components from it with `shadcn add @kiiz/<name>`. The [README](README.md)
explains the layout and how to add a component; keep it true when a change
alters what it describes.

## Commands

```bash
mise install          # Node.js and pnpm, pinned in mise.toml
mise run packages     # pnpm install
mise run dev          # the preview site
mise run check        # format check, lint and type-check (Vite+)
mise run build        # shadcn build into public/r, then the preview site into dist
mise run preview      # serve dist, to try `shadcn add` against it
```

Before finishing a change, `mise run check` and `mise run build` must pass.

## Rules

- The registry is public: everything under `registry/` is served as source to
  anyone. No secrets, internal URLs or API shapes; product logic belongs in
  the app, not here.
- Every component is an item in `registry.json`, with its npm `dependencies`
  and, for other Kiiz items, `registryDependencies` as `@kiiz/<name>`. Stock
  shadcn items are referenced by bare name (`dialog`).
- Components import `cn` from `@/lib/utils` (the `utils` item), never from
  the `cn` npm package stock shadcn components now use. Other Kiiz items are
  imported as `@/registry/new-york/<type>/<name>`; the CLI should rewrite
  that to the app's aliases, but no component does it yet, so check the
  first one with a real install. The paths are set in tsconfig.json,
  tsconfig.app.json and vite.config.ts: change them together.
- Components use the Kiiz tokens (shadcn's semantic names plus `brand`,
  `brand-ring`, `turquoise`, `link`, `status-ready`/`warning`/`error`,
  the turquoise/red/ink palette and the `text-h1`… type styles) and
  list `@kiiz/theme` in `registryDependencies`. The tokens live in one place,
  `src/index.css`: the build makes both the `theme` item (`public/r/theme.json`)
  and the standalone pure-CSS stylesheet (`public/tokens.css`) from it
  (`scripts/theme.ts`), and the console and kiiz.cloud consume them rather than
  keeping independent copies. Change a token here, never in an app.
  Keep those blocks in the shapes the README's "Changing the tokens" gives;
  the build stops on anything the CLI can't install cleanly.
- Accessible names come from props, with Russian defaults; components import
  nothing from an app (no i18n), and each name is one whole sentence the app
  can replace.
- Every item gets a demo in `src/App.tsx`.
- `public/r`, `public/tokens.css`, `public/components.css`, and `public/kiiz.css` are built, never committed.
- Versions are pinned in mise.toml (Node.js, pnpm) and the pnpm catalog
  (Vite+). Never relax pnpm's `minimumReleaseAge` or add to `allowBuilds`
  without asking.
- Deploys go through GitHub Actions on a push to main; don't run
  `pnpm run deploy` or Wrangler against Cloudflare unless asked.
