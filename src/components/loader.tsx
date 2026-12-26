import * as React from "react"

import { cx } from "../lib/cx"

import "./loader.css"

const LINE = { pathLength: 100, strokeDasharray: 100 }

/**
 * The curls gather into the mark while a section or the app loads. Mark the
 * loading area itself `aria-busy="true"`.
 */
function Loader({
  className,
  variant = "horn",
  delayed = true,
  label = "Загрузка",
  ...props
}: Omit<React.ComponentProps<"svg">, "children"> & {
  /** `horn` (Мүйіз, 3rem) for sections; `cloud` (Бұлт-мүйіз, 7.5rem) for app startup. */
  variant?: "horn" | "cloud"
  /** Wait 300 ms before showing, so a short wait shows nothing. */
  delayed?: boolean
  /** The accessible name, in the interface's language. */
  label?: string
}) {
  const svgProps = {
    "data-slot": "loader",
    "data-variant": variant,
    "data-delayed": delayed ? "true" : undefined,
    role: "img",
    "aria-label": label,
    className: cx("kz-loader", className),
    ...props
  } satisfies React.ComponentProps<"svg"> & Record<string, unknown>

  if (variant === "cloud") {
    return (
      <svg viewBox="0 32 100 41" {...svgProps}>
        <path className="kz-loader-c1" {...LINE} d="M50 70 V48" />
        <path
          className="kz-loader-c2"
          {...LINE}
          d="M50 48 A13 13 0 0 1 76.000 48.000 A8.5 8.5 0 0 1 59.000 48.000 A4 4 0 0 1 67.000 48.000"
        />
        <path
          className="kz-loader-c2"
          {...LINE}
          d="M50 48 A13 13 0 0 0 24.000 48.000 A8.5 8.5 0 0 0 41.000 48.000 A4 4 0 0 0 33.000 48.000"
        />
        <path
          className="kz-loader-c3"
          {...LINE}
          d="M50 70 H14 A11 11 0 0 1 14.000 48.000 A7 7 0 0 1 14.000 62.000 A3 3 0 0 1 14.000 56.000"
        />
        <path
          className="kz-loader-c3"
          {...LINE}
          d="M50 70 H86 A11 11 0 0 0 86.000 48.000 A7 7 0 0 0 86.000 62.000 A3 3 0 0 0 86.000 56.000"
        />
      </svg>
    )
  }

  return (
    <svg viewBox="20 34 60 58" {...svgProps}>
      <path className="kz-loader-stem" {...LINE} d="M50 88 V52" />
      <path
        className="kz-loader-arm"
        {...LINE}
        d="M50 52 A13 13 0 0 1 76.000 52.000 A8.5 8.5 0 0 1 59.000 52.000 A4 4 0 0 1 67.000 52.000"
      />
      <path
        className="kz-loader-arm"
        {...LINE}
        d="M50 52 A13 13 0 0 0 24.000 52.000 A8.5 8.5 0 0 0 41.000 52.000 A4 4 0 0 0 33.000 52.000"
      />
    </svg>
  )
}

export { Loader }
