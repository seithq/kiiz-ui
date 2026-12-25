/**
 * Builds:
 *   1. `public/r/theme.json` — the `theme` registry item for the shadcn CLI.
 *   2. `public/tokens.css`   — standalone pure-CSS design tokens (`@layer tokens`).
 *   3. `public/components.css` — standalone pure-CSS component styles (`@layer components`).
 *   4. `public/kiiz.css`     — single drop-in stylesheet (`tokens` + `components`)
 *      for sites built on pure modern CSS without Tailwind (such as kiiz.cloud).
 *
 * Run after `shadcn build`.
 */
import { readFileSync, writeFileSync } from "node:fs"

import postcss from "postcss"
import type { ChildNode, Container } from "postcss"

const SOURCE = "src/index.css"
const REGISTRY = "registry.json"
const ITEM = "public/r/theme.json"
const TOKENS_CSS = "public/tokens.css"
const COMPONENTS_CSS = "public/components.css"
const BUNDLE_CSS = "public/kiiz.css"

const COMPONENT_STYLES = [
  "registry/new-york/ui/brand-logo.css",
  "registry/new-york/ui/button.css",
  "registry/new-york/ui/status-badge.css",
  "registry/new-york/ui/surface-card.css",
  "registry/new-york/ui/tabs.css"
]

type Declarations = Record<string, string>
type CssVars = { theme: Declarations; light: Declarations; dark: Declarations }
type Css = Record<string, Declarations | Record<string, Declarations>>

const PREVIEW_ONLY = new Set(["import", "source", "custom-variant", "layer"])
const MODES: Record<string, "light" | "dark" | undefined> = { ":root": "light", ".dark": "dark" }
const COLOUR = /^(#|rgba?\(|hsla?\(|oklch\(|oklab\(|lab\(|lch\(|color\()/

function at(node: ChildNode) {
  return `${SOURCE}:${node.source?.start?.line ?? "?"}`
}

function oneLine(text: string) {
  return text.replace(/\s+/g, " ").trim()
}

function declarations(container: Container, what: string) {
  const result: Declarations = {}
  container.each((node) => {
    if (node.type === "comment") return
    if (node.type !== "decl") {
      throw new Error(`${at(node)}: ${what} can hold only declarations for the theme item`)
    }
    result[node.prop] = oneLine(node.value)
  })
  return result
}

function build(css: string) {
  const cssVars: CssVars = { theme: {}, light: {}, dark: {} }
  const out: Css = {}
  const rawLight: Declarations = {}
  const rawDark: Declarations = {}
  const pureTokens: Declarations = {}
  const keyframes: Record<string, Record<string, Declarations>> = {}

  const root = postcss.parse(css, { from: SOURCE })
  root.each((node) => {
    if (node.type === "comment") return

    if (node.type === "rule") {
      const mode = MODES[node.selector]
      if (!mode) {
        throw new Error(`${at(node)}: only :root and .dark rules ship in the theme item`)
      }
      for (const [prop, value] of Object.entries(declarations(node, node.selector))) {
        if (mode === "light") rawLight[prop] = value
        else rawDark[prop] = value

        if (prop.startsWith("--") && COLOUR.test(value)) {
          cssVars[mode][prop.slice(2)] = value
        } else {
          const rule = (out[node.selector] ??= {}) as Declarations
          rule[prop] = value
        }
      }
      return
    }

    if (node.type !== "atrule") return
    const rule = node
    if (PREVIEW_ONLY.has(rule.name)) return

    if (rule.name === "theme") {
      if (rule.params !== "inline") {
        throw new Error(
          `${at(node)}: write @theme inline, as the shadcn CLI does (not "@theme ${rule.params}")`
        )
      }
      rule.each((child) => {
        if (child.type === "comment") return
        if (child.type === "decl") {
          const name = child.prop.slice(2)
          const value = oneLine(child.value)
          cssVars.theme[name] = value
          if (!name.startsWith("color-") && !name.endsWith("*")) {
            pureTokens[child.prop] = value
          }
        } else if (child.type === "atrule" && child.name === "keyframes") {
          const frames: Record<string, Declarations> = {}
          child.each((frame) => {
            if (frame.type === "comment") return
            if (frame.type !== "rule") throw new Error(`${at(frame)}: expected a keyframe`)
            frames[oneLine(frame.selector)] = declarations(frame, "a keyframe")
          })
          out[`@keyframes ${child.params}`] = frames
          keyframes[child.params] = frames
        } else {
          throw new Error(`${at(child)}: @theme inline can hold declarations and @keyframes only`)
        }
      })
      return
    }

    if (rule.name === "utility") {
      out[`@utility ${rule.params}`] = declarations(rule, `@utility ${rule.params}`)
      return
    }

    throw new Error(
      `${at(node)}: the shadcn CLI can't install @${rule.name} cleanly; keep it out of ${SOURCE}`
    )
  })

  return { cssVars, css: out, rawLight, rawDark, pureTokens, keyframes }
}

function formatBlock(selector: string, decls: Declarations, indent = "  "): string {
  const lines = Object.entries(decls).map(([prop, value]) => `${indent}  ${prop}: ${value};`)
  return `${indent}${selector} {\n${lines.join("\n")}\n${indent}}`
}

function buildTokensCss(
  rawLight: Declarations,
  rawDark: Declarations,
  pureTokens: Declarations,
  keyframes: Record<string, Record<string, Declarations>>
): string {
  const sections: string[] = [
    "/* Generated from src/index.css by scripts/theme.ts — do not edit by hand. */",
    "@layer tokens {",
    formatBlock(":root", { ...rawLight, ...pureTokens }),
    "",
    formatBlock(".dark", rawDark),
    "",
    "  @media (prefers-color-scheme: dark) {",
    formatBlock(":root:not(.light)", rawDark, "    "),
    "  }",
    "}"
  ]

  for (const [name, frames] of Object.entries(keyframes)) {
    const body = Object.entries(frames)
      .map(([stop, decls]) => formatBlock(stop, decls, "  "))
      .join("\n")
    sections.push("", `@keyframes ${name} {\n${body}\n}`)
  }

  return `${sections.join("\n")}\n`
}

function buildComponentsCss(): string {
  const header =
    "/* Generated from registry/new-york/ui/*.css by scripts/theme.ts — do not edit by hand. */"
  const parts = COMPONENT_STYLES.map(
    (file) => `/* ${file} */\n${readFileSync(file, "utf8").trim()}`
  )
  return `${header}\n\n${parts.join("\n\n")}\n`
}

const registry = JSON.parse(readFileSync(REGISTRY, "utf8")) as {
  items: { name: string; cssVars?: unknown; css?: unknown }[]
}
const source = registry.items.find((item) => item.name === "theme")
if (!source) throw new Error(`${REGISTRY} has no theme item`)
if (source.cssVars || source.css) {
  throw new Error(`${REGISTRY}: the theme item's cssVars and css come from ${SOURCE}; remove them`)
}

const item = JSON.parse(readFileSync(ITEM, "utf8")) as Record<string, unknown>
const { cssVars, css, rawLight, rawDark, pureTokens, keyframes } = build(
  readFileSync(SOURCE, "utf8")
)

const tokensCss = buildTokensCss(rawLight, rawDark, pureTokens, keyframes)
const componentsCss = buildComponentsCss()
const bundleCss = [
  "/* Generated by scripts/theme.ts — standalone Kiiz design tokens + components. */",
  "@layer tokens, base, components;",
  "",
  tokensCss.trim(),
  "",
  componentsCss.trim(),
  ""
].join("\n")

writeFileSync(ITEM, JSON.stringify({ ...item, cssVars, css }, null, 2) + "\n")
writeFileSync(TOKENS_CSS, tokensCss)
writeFileSync(COMPONENTS_CSS, componentsCss)
writeFileSync(BUNDLE_CSS, bundleCss)

console.log(
  `${ITEM}: ${Object.keys(cssVars.light).length} light and ${Object.keys(cssVars.dark).length} dark colours, ` +
    `${Object.keys(cssVars.theme).length} theme variables, ${Object.keys(css).length} css entries ` +
    `(+ ${TOKENS_CSS}, ${COMPONENTS_CSS}, ${BUNDLE_CSS})`
)
