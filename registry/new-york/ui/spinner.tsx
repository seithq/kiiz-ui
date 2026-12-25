import * as React from "react"

import { cn } from "@/lib/utils"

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

/** sm follows the text (at least 16px), for text and buttons; md 24px, lg 40px. */
const SIZES: Record<SpinnerSize, string> = {
  sm: cn("size-[1em] min-h-4 min-w-4 stroke-7"),
  md: cn("size-6 stroke-6"),
  lg: cn("size-10 stroke-6")
}

/**
 * A short wait of unknown length (1–10s). It appears only after 300 ms; in
 * a button it takes the button's text colour. With reduced motion it still
 * waits, but doesn't turn.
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
      viewBox={viewBox}
      role="img"
      aria-label={label}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn(
        "fill-none stroke-current text-turquoise in-data-[slot=button]:text-inherit",
        SIZES[size],
        delayed
          ? "animate-kz-appear-spin motion-reduce:animate-kz-appear"
          : "animate-kz-spin motion-reduce:animate-none",
        className
      )}
      {...props}
    >
      <path d={d} />
    </svg>
  )
}

export { Spinner }
