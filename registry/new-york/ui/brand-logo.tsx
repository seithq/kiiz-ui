import * as React from "react"

import { cn } from "@/lib/utils"

const HORN_PATH =
  "M50 81 V44 M50 44 A19 19 0 0 1 88 44 A10 10 0 0 1 68 44 M50 44 A19 19 0 0 0 12 44 A10 10 0 0 0 32 44"

/**
 * Baked vector outlines for "kiiz" instantiated from Fraunces Soft
 * (wght=500, SOFT=100, WONK=0, opsz=72, -0.02em tracking) so the wordmark
 * renders identically everywhere without loading an extra web font.
 */
const WORDMARK_PATH =
  "M5 98Q3.1 98 2.1 97.1Q1 96.2 1 94.6Q1 93.2 1.7 92.4Q2.4 91.5 3.7 90.9L5.8 90.2Q7.2 89.7 7.8 88.7Q8.5 87.6 8.5 85.1V16.9Q8.5 14.8 7.8 13.9Q7.2 13 5.9 12.6L2.6 12.4Q1.3 11.9 0.7 11.1Q0 10.4 0 9.2Q0 7.9 0.8 6.9Q1.7 6 3.6 5.3L13.5 1.7Q15.8 0.8 17.3 0.4Q18.8 0 20.1 0Q21.9 0 22.9 1.1Q23.9 2.3 23.9 4.1V85.1Q23.9 87.8 24.5 88.9Q25.1 90 26.5 90.6L28.7 91.3Q30.9 92.4 30.9 94.6Q30.9 98 27.3 98ZM18.7 69.5 43.8 48.9Q45.2 47.8 45.1 46.8Q45.1 45.8 43.6 45.2L41.2 44.5Q39.8 43.9 39.2 43.1Q38.7 42.2 38.7 41.2Q38.7 39.5 39.8 38.6Q40.9 37.6 42.8 37.6H63.8Q65.7 37.6 66.8 38.6Q67.8 39.5 67.8 41.1Q67.8 42.6 66.7 43.8Q65.6 45 62.1 45.7Q59.6 46.1 57.7 47.1Q55.8 48.1 52.6 50.7L20.7 76.8ZM39.8 55.4 61.7 85.5Q63.3 87.7 64.4 88.7Q65.6 89.7 67.1 90.4Q69 91.5 69.8 92.4Q70.7 93.4 70.7 94.7Q70.7 96.3 69.7 97.2Q68.6 98 66.7 98H44Q42.3 98 41.3 97.1Q40.3 96.2 40.3 94.6Q40.3 93.5 40.8 92.8Q41.3 92 42.6 91.5L44.8 90.7Q47 89.9 46.7 88.7Q46.4 87.5 44.3 84.7L28.9 63.8Z M95.8 40.8V85.1Q95.8 87.6 96.5 88.7Q97.1 89.7 98.5 90.2L100.6 90.9Q101.8 91.5 102.5 92.4Q103.2 93.2 103.2 94.6Q103.2 96.2 102.2 97.1Q101.1 98 99.2 98H76.9Q75 98 74 97.1Q72.9 96.2 72.9 94.6Q72.9 93.2 73.6 92.4Q74.3 91.5 75.6 90.9L77.7 90.2Q79.1 89.7 79.7 88.7Q80.4 87.6 80.4 85.1V53.6Q80.4 51.5 79.7 50.6Q79.1 49.7 77.8 49.3L74.5 49.1Q73.2 48.6 72.6 47.8Q71.9 47.1 71.9 45.9Q71.9 44.6 72.7 43.6Q73.6 42.7 75.5 42L85.4 38.4Q87.7 37.5 89.2 37.1Q90.7 36.7 92 36.7Q93.8 36.7 94.8 37.8Q95.8 39 95.8 40.8ZM86.8 26.1Q82.1 26.1 79.3 23.6Q76.5 21 76.5 16.9Q76.5 12.7 79.3 10.2Q82.1 7.7 86.8 7.7Q91.5 7.7 94.3 10.2Q97.2 12.7 97.2 16.8Q97.2 21 94.3 23.6Q91.5 26.1 86.8 26.1Z M130.5 40.8V85.1Q130.5 87.6 131.2 88.7Q131.8 89.7 133.2 90.2L135.3 90.9Q136.5 91.5 137.2 92.4Q137.9 93.2 137.9 94.6Q137.9 96.2 136.9 97.1Q135.9 98 134 98H111.6Q109.7 98 108.7 97.1Q107.6 96.2 107.6 94.6Q107.6 93.2 108.3 92.4Q109 91.5 110.3 90.9L112.4 90.2Q113.8 89.7 114.4 88.7Q115.1 87.6 115.1 85.1V53.6Q115.1 51.5 114.5 50.6Q113.8 49.7 112.6 49.3L109.2 49.1Q107.9 48.6 107.3 47.8Q106.6 47.1 106.6 45.9Q106.6 44.6 107.5 43.6Q108.3 42.7 110.2 42L120.1 38.4Q122.4 37.5 123.9 37.1Q125.4 36.7 126.7 36.7Q128.5 36.7 129.5 37.8Q130.5 39 130.5 40.8ZM121.5 26.1Q116.8 26.1 114 23.6Q111.2 21 111.2 16.9Q111.2 12.7 114 10.2Q116.8 7.7 121.5 7.7Q126.2 7.7 129 10.2Q131.9 12.7 131.9 16.8Q131.9 21 129 23.6Q126.2 26.1 121.5 26.1Z M191 48.6 157 94.9 154.6 91.1H173.8Q177.1 91.1 179.1 90.5Q181.1 90 182.7 88.5Q184.2 87.1 185.8 84.4L188.7 79.3Q189.6 77.7 190.8 77.1Q191.9 76.5 193.3 76.8Q194.8 77.1 195.4 78.2Q196.1 79.3 195.7 80.9L192.3 95.7Q191.8 97.9 190.9 99Q190 100 188.5 100Q186.7 100 185.3 99Q183.8 98 180.6 98H147.6Q144.4 98 143 96.8Q141.6 95.5 141.6 93.5Q141.6 92.2 142.2 90.8Q142.8 89.5 144.3 87.5L178.4 41.1L180.5 44.6H162.4Q159.6 44.6 157.8 45Q155.9 45.4 154.6 46.6Q153.3 47.8 151.9 50L149.7 54.1Q148.8 55.7 147.6 56.3Q146.5 56.9 145.1 56.6Q143.6 56.3 143 55.2Q142.3 54.1 142.7 52.5L145.6 39.7Q146.1 37.5 147 36.6Q147.8 35.7 149.4 35.7Q151.1 35.7 152.5 36.7Q154 37.6 157.1 37.6H189.3Q192 37.6 193.3 38.6Q194.5 39.6 194.5 41.6Q194.5 42.9 193.8 44.4Q193 45.9 191 48.6Z"

type BrandSize = "sm" | "md" | "lg"

const MARK_SIZES: Record<BrandSize, string> = {
  sm: "size-6",
  md: "size-7",
  lg: "size-11"
}

const WORD_SIZES: Record<BrandSize, string> = {
  sm: "h-[1.05rem]",
  md: "h-5",
  lg: "h-8"
}

const GAP_SIZES: Record<BrandSize, string> = {
  sm: "gap-2",
  md: "gap-2.5",
  lg: "gap-3.5"
}

/**
 * The Kiiz emblem (A4 · rx 30): white Мүйіз ornament on a soft-rounded
 * ornament-red tile with an inner highlight ring.
 */
function BrandMark({
  className,
  size = "md",
  label,
  ...props
}: Omit<React.ComponentProps<"svg">, "children"> & {
  size?: BrandSize
  /** Provide an accessible name when rendered standalone (omit when decorative inside BrandLogo). */
  label?: string
}) {
  return (
    <svg
      data-slot="brand-mark"
      viewBox="0 0 100 100"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("shrink-0", MARK_SIZES[size], className)}
      {...props}
    >
      <rect width="100" height="100" rx="30" fill="#C42E25" />
      <rect
        x="2"
        y="2"
        width="96"
        height="96"
        rx="28"
        fill="none"
        stroke="#F4A59D"
        strokeWidth="3.2"
      />
      <path
        d={HORN_PATH}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="10.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/**
 * The horizontal Kiiz brand lockup: BrandMark paired with the baked Fraunces Soft
 * (500 · SOFT 100) vector wordmark. Inherits text colour for both light and obsidian themes.
 */
function BrandLogo({
  className,
  size = "md",
  markOnly = false,
  label = "Kiiz",
  ...props
}: Omit<React.ComponentProps<"span">, "children"> & {
  size?: BrandSize
  /** Render only the A4 tile (for collapsed sidebars and compact chrome). */
  markOnly?: boolean
  /** Accessible name announced by screen readers. */
  label?: string
}) {
  if (markOnly) {
    return (
      <span
        data-slot="brand-logo"
        className={cn("inline-flex shrink-0 items-center", className)}
        {...props}
      >
        <BrandMark size={size} label={label} />
      </span>
    )
  }

  return (
    <span
      data-slot="brand-logo"
      role="img"
      aria-label={label}
      className={cn(
        "inline-flex shrink-0 items-center text-foreground",
        GAP_SIZES[size],
        className
      )}
      {...props}
    >
      <BrandMark size={size} />
      <svg
        data-slot="brand-wordmark"
        viewBox="0 0 195.9 100"
        aria-hidden="true"
        className={cn("w-auto shrink-0 fill-current", WORD_SIZES[size])}
      >
        <path d={WORDMARK_PATH} />
      </svg>
    </span>
  )
}

export { BrandLogo, BrandMark }
