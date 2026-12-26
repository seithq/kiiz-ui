import react from "@vitejs/plugin-react"
import { defineConfig, lazyPlugins } from "vite-plus"

// https://vite.dev/config/
export default defineConfig({
  fmt: {
    semi: false,
    singleQuote: false,
    sortPackageJson: true,
    sortImports: true,
    trailingComma: "none"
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
        // Library components export helper builders (e.g. buttonVariants) alongside components.
        files: ["src/components/**"],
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
  plugins: lazyPlugins(() => [react()])
})
