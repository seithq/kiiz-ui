import { fileURLToPath } from "node:url"

import tailwindcss from "@tailwindcss/vite"
import react from "@vitejs/plugin-react"
import { defineConfig, lazyPlugins } from "vite-plus"

const path = (p: string) => fileURLToPath(new URL(p, import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  fmt: {
    semi: false,
    singleQuote: false,
    sortPackageJson: true,
    sortImports: true,
    trailingComma: "none",
    sortTailwindcss: {
      stylesheet: "src/index.css",
      functions: ["cn", "cva"]
    }
  },
  lint: {
    plugins: ["react", "typescript", "oxc"],
    rules: {
      "react/rules-of-hooks": "error",
      "react/only-export-components": [
        "warn",
        {
          allowConstantExport: true
        }
      ],
      "vite-plus/prefer-vite-plus-imports": "error"
    },
    overrides: [
      {
        // shadcn components export their variants (buttonVariants) next to
        // the component, and apps import them from there.
        files: ["registry/**"],
        rules: { "react/only-export-components": "off" }
      }
    ],
    options: {
      typeAware: true,
      typeCheck: true
    },
    jsPlugins: [
      {
        name: "vite-plus",
        specifier: "vite-plus/oxlint-plugin"
      }
    ]
  },
  // The paths in tsconfig.json: "@/lib" is the registry's own utils.
  resolve: {
    alias: [
      { find: /^@\/lib\//, replacement: path("./registry/new-york/lib/") },
      { find: /^@\//, replacement: path("./") }
    ]
  },
  plugins: lazyPlugins(() => [react(), tailwindcss()])
})
