import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import { cn } from "@/lib/utils"

const statusBadgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-label font-medium whitespace-nowrap kz-tabular forced-colors:border-[CanvasText]",
  {
    variants: {
      tone: {
        ready:
          "border-status-ready/25 bg-status-ready-bg text-status-ready shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
        warning:
          "border-status-warning/30 bg-status-warning-bg text-status-warning shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
        error:
          "border-status-error/25 bg-status-error-bg text-status-error shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
        info: "border-turquoise/25 bg-turquoise-soft text-turquoise shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]",
        neutral: "border-dashed border-input/70 bg-transparent text-muted-foreground"
      }
    },
    defaultVariants: {
      tone: "neutral"
    }
  }
)

type StatusTone = NonNullable<VariantProps<typeof statusBadgeVariants>["tone"]>

function StatusIndicator({ tone }: { tone: StatusTone }) {
  if (tone === "ready") {
    return (
      <span
        aria-hidden="true"
        className="relative inline-flex size-2.5 shrink-0 items-center justify-center"
      >
        <span className="absolute inset-0 rounded-full bg-status-ready/30 motion-safe:animate-pulse" />
        <span className="relative size-1.5 rounded-full bg-status-ready forced-colors:bg-[CanvasText]" />
      </span>
    )
  }

  if (tone === "warning") {
    return (
      <svg
        aria-hidden="true"
        viewBox="-4 -19.9 34 34"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-3 shrink-0 animate-kz-spin fill-none stroke-current stroke-[5.5] motion-reduce:animate-none"
      >
        <path d="M0 0 A13 13 0 0 1 26 0 A7.2 7.2 0 0 1 11.6 0" />
      </svg>
    )
  }

  if (tone === "info") {
    return (
      <span
        aria-hidden="true"
        className="inline-block size-[7px] shrink-0 rotate-45 rounded-[1.5px] bg-turquoise forced-colors:bg-[CanvasText]"
      />
    )
  }

  if (tone === "error") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        strokeLinecap="round"
        className="size-2.5 shrink-0 fill-none stroke-current stroke-2"
      >
        <path d="M3 3l6 6M9 3l-6 6" />
      </svg>
    )
  }

  return (
    <span
      aria-hidden="true"
      className="size-1.5 shrink-0 rounded-full bg-muted-foreground forced-colors:bg-[CanvasText]"
    />
  )
}

/**
 * Semantic status indicator for deployments, databases, caches, and domains.
 * Pairs a hairline specular border with a distinct indicator per state (halo
 * dot for ready, miniature spinning Шимай curl for warning/building, diamond
 * for info, cross for error, dashed outline for neutral/upcoming) so state
 * never relies on colour alone.
 */
function StatusBadge({
  className,
  tone = "neutral",
  dot,
  children,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof statusBadgeVariants> & {
    /** Show the leading status indicator. Defaults to true for active tones and false for neutral labels (such as "Скоро"). */
    dot?: boolean
  }) {
  const resolvedTone = tone ?? "neutral"
  const showIndicator = dot ?? resolvedTone !== "neutral"

  return (
    <span
      data-slot="status-badge"
      data-tone={resolvedTone}
      className={cn(statusBadgeVariants({ tone: resolvedTone }), className)}
      {...props}
    >
      {showIndicator && <StatusIndicator tone={resolvedTone} />}
      {children}
    </span>
  )
}

export { StatusBadge, statusBadgeVariants }
