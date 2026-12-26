import * as React from "react"

import { cx } from "../lib/cx"

import "./spinner.css"

type SpinnerSize = "sm" | "md" | "lg"

/**
 * Шимай: one curl of the horn, turning clockwise. `sm` has two turns of
 * the curl, `md` and `lg` three (the logo's horn).
 */
const PATHS: Record<SpinnerSize, { viewBox: string; d: string }> = {
  sm: {
    viewBox: "-4 -19.9 34 34",
    d: "M0 0 A13 13 0 0 1 26.000 0.000 A7.2 7.2 0 0 1 11.600 0.000"
  },
  md: {
    viewBox: "-4 -19.25 34 34",
    d: "M0 0 A13 13 0 0 1 26.000 0.000 A8.5 8.5 0 0 1 9.000 0.000 A4 4 0 0 1 17.000 0.000"
  },
  lg: {
    viewBox: "-4 -19.25 34 34",
    d: "M0 0 A13 13 0 0 1 26.000 0.000 A8.5 8.5 0 0 1 9.000 0.000 A4 4 0 0 1 17.000 0.000"
  }
}

/**
 * A short wait of unknown length (1–10s). Appears after 300 ms by default;
 * inside a `.kz-btn` it inherits the button's text colour.
 */
function Spinner({
  className,
  size = "sm",
  delayed = true,
  label = "Загрузка",
  ...props
}: React.ComponentProps<"svg"> & {
  size?: SpinnerSize
  /** Wait 300 ms before showing, so a short wait shows nothing. */
  delayed?: boolean
  /** The accessible name, in the interface's language. */
  label?: string
}) {
  const { viewBox, d } = PATHS[size]

  return (
    <svg
      data-slot="spinner"
      data-size={size}
      data-delayed={delayed ? "true" : undefined}
      viewBox={viewBox}
      role="img"
      aria-label={label}
      className={cx("kz-spinner", className)}
      {...props}
    >
      <path d={d} />
    </svg>
  )
}

export { Spinner, type SpinnerSize }
