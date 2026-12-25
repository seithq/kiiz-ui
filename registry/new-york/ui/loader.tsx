import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Each part draws in on its own beat of one cycle. With reduced motion
 * nothing moves and the whole mark shows.
 */
const DRAW = {
  stem: cn("animate-kz-draw-1 motion-reduce:animate-none"),
  arm: cn("animate-kz-draw-2 motion-reduce:animate-none"),
  c1: cn("animate-kz-draw-a motion-reduce:animate-none"),
  c2: cn("animate-kz-draw-b motion-reduce:animate-none"),
  c3: cn("animate-kz-draw-c motion-reduce:animate-none")
}

/** Each path draws itself: 100 units long, dashed to its full length. */
const LINE = { pathLength: 100, strokeDasharray: 100 }

/**
 * The curls gather into the mark while a section or the app loads. Where
 * the page's structure is already known, show a skeleton instead. Mark the
 * loading area itself `aria-busy="true"`.
 */
function Loader({
  className,
  variant = "horn",
  delayed = true,
  label = "Загрузка",
  ...props
}: Omit<React.ComponentProps<"svg">, "children"> & {
  /**
   * `horn` (Мүйіз, 3rem): a section's or panel's first load. `cloud`
   * (Бұлт-мүйіз, 7.5rem): the app's start and full-screen transitions,
   * once a session.
   */
  variant?: "horn" | "cloud"
  /** Wait 300 ms before showing, so a short wait shows nothing. */
  delayed?: boolean
  /** The accessible name, in the interface's language. */
  label?: string
}) {
  const svg = {
    "data-slot": "loader",
    role: "img",
    "aria-label": label,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className: cn(
      "h-auto fill-none stroke-current stroke-6 text-turquoise",
      variant === "horn" ? "w-12" : "w-30",
      delayed && "animate-kz-appear",
      className
    ),
    ...props
  } satisfies React.ComponentProps<"svg"> & { "data-slot": string }

  if (variant === "cloud") {
    return (
      <svg viewBox="0 32 100 41" {...svg}>
        <path className={DRAW.c1} {...LINE} d="M50 70 V48" />
        <path
          className={DRAW.c2}
          {...LINE}
          d="M50 48 A13 13 0 0 1 76.000 48.000 A8.5 8.5 0 0 1 59.000 48.000 A4 4 0 0 1 67.000 48.000"
        />
        <path
          className={DRAW.c2}
          {...LINE}
          d="M50 48 A13 13 0 0 0 24.000 48.000 A8.5 8.5 0 0 0 41.000 48.000 A4 4 0 0 0 33.000 48.000"
        />
        <path
          className={DRAW.c3}
          {...LINE}
          d="M50 70 H14 A11 11 0 0 1 14.000 48.000 A7 7 0 0 1 14.000 62.000 A3 3 0 0 1 14.000 56.000"
        />
        <path
          className={DRAW.c3}
          {...LINE}
          d="M50 70 H86 A11 11 0 0 0 86.000 48.000 A7 7 0 0 0 86.000 62.000 A3 3 0 0 0 86.000 56.000"
        />
      </svg>
    )
  }

  return (
    <svg viewBox="20 34 60 58" {...svg}>
      <path className={DRAW.stem} {...LINE} d="M50 88 V52" />
      <path
        className={DRAW.arm}
        {...LINE}
        d="M50 52 A13 13 0 0 1 76.000 52.000 A8.5 8.5 0 0 1 59.000 52.000 A4 4 0 0 1 67.000 52.000"
      />
      <path
        className={DRAW.arm}
        {...LINE}
        d="M50 52 A13 13 0 0 0 24.000 52.000 A8.5 8.5 0 0 0 41.000 52.000 A4 4 0 0 0 33.000 52.000"
      />
    </svg>
  )
}

export { Loader }
