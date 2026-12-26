import "@fontsource-variable/inter"
import "@fontsource-variable/jetbrains-mono"
import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import "../styles/kiiz.css"
import App from "./App.tsx"

export type ThemeChoice = "system" | "light" | "dark"

const STORAGE_KEY = "kiiz-ui-theme"

function readStoredTheme(): ThemeChoice {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (raw === "light" || raw === "dark" || raw === "system") return raw
  } catch {
    // Ignore storage errors in restricted environments.
  }
  return "system"
}

export function applyThemeChoice(choice: ThemeChoice) {
  const darkQuery = window.matchMedia("(prefers-color-scheme: dark)")
  const isDark = choice === "dark" || (choice === "system" && darkQuery.matches)
  const root = document.documentElement
  root.classList.toggle("dark", isDark)
  root.classList.toggle("light", !isDark)
  try {
    window.localStorage.setItem(STORAGE_KEY, choice)
  } catch {
    // Ignore storage errors.
  }
}

const darkQuery = window.matchMedia("(prefers-color-scheme: dark)")
applyThemeChoice(readStoredTheme())
darkQuery.addEventListener("change", () => {
  if (readStoredTheme() === "system") applyThemeChoice("system")
})

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App initialTheme={readStoredTheme()} />
  </StrictMode>
)
