/**
 * Builds the `theme` registry item from src/index.css, the one source of
 * the Kiiz tokens. Run after `shadcn build`: it fills public/r/theme.json's
 * cssVars and css, which registry.json leaves out so they can't drift.
 *
 * What ships, and how the shadcn CLI writes it into the app's stylesheet:
 *
 *   :root, .dark      colours → cssVars.light / cssVars.dark (the CLI also maps
 *                     each one to --color-*); anything else, such as --radius
 *                     or color-scheme → css[":root"] / css[".dark"]
 *   @theme inline     declarations → cssVars.theme (the CLI's `@theme inline`);
 *                     @keyframes → css["@keyframes …"] (the CLI puts them in
 *                     `@theme inline` too)
 *   @utility          flat declarations → css["@utility …"]
 *
 * The CLI re-applies the theme on every `add` of an item that depends on it,
 * and the forms above are the ones it updates in place. Anything else (a
 * plain or static @theme, @property, an at-rule nested in a utility) it
 * can't write, or writes again on each add, so the build stops on it.
 * @import, @source, @custom-variant and @layer are the preview site's own
 * and are skipped.
 */
import { readFileSync, writeFileSync } from "node:fs"

import postcss from "postcss"
import type { ChildNode, Container } from "postcss"

const SOURCE = "src/index.css"
const REGISTRY = "registry.json"
const ITEM = "public/r/theme.json"

type Declarations = Record<string, string>
type CssVars = { theme: Declarations; light: Declarations; dark: Declarations }
type Css = Record<string, Declarations | Record<string, Declarations>>

const PREVIEW_ONLY = new Set(["import", "source", "custom-variant", "layer"])
const MODES: Record<string, "light" | "dark" | undefined> = { ":root": "light", ".dark": "dark" }
const COLOUR = /^(#|rgba?\(|hsla?\(|oklch\(|oklab\(|lab\(|lch\(|color\()/

/** Where in the source a node is, for the errors. */
function at(node: ChildNode) {
  return `${SOURCE}:${node.source?.start?.line ?? "?"}`
}

/** One line of whitespace, as a value or selector in JSON. */
function oneLine(text: string) {
  return text.replace(/\s+/g, " ").trim()
}

/** The node's declarations; anything else in it stops the build. */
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

  const root = postcss.parse(css, { from: SOURCE })
  root.each((node) => {
    if (node.type === "comment") return

    if (node.type === "rule") {
      const mode = MODES[node.selector]
      if (!mode) {
        throw new Error(`${at(node)}: only :root and .dark rules ship in the theme item`)
      }
      for (const [prop, value] of Object.entries(declarations(node, node.selector))) {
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
          cssVars.theme[child.prop.slice(2)] = oneLine(child.value)
        } else if (child.type === "atrule" && child.name === "keyframes") {
          const frames: Record<string, Declarations> = {}
          child.each((frame) => {
            if (frame.type === "comment") return
            if (frame.type !== "rule") throw new Error(`${at(frame)}: expected a keyframe`)
            frames[oneLine(frame.selector)] = declarations(frame, "a keyframe")
          })
          out[`@keyframes ${child.params}`] = frames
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

  return { cssVars, css: out }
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
const { cssVars, css } = build(readFileSync(SOURCE, "utf8"))
writeFileSync(ITEM, JSON.stringify({ ...item, cssVars, css }, null, 2) + "\n")

console.log(
  `${ITEM}: ${Object.keys(cssVars.light).length} light and ${Object.keys(cssVars.dark).length} dark colours, ` +
    `${Object.keys(cssVars.theme).length} theme variables, ${Object.keys(css).length} css entries`
)
