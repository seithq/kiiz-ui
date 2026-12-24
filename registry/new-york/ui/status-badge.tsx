import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import { cn } from "@/lib/utils"

const statusBadgeVariants = cva(
  "inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-transparent px-2.5 py-0.5 text-label font-medium whitespace-nowrap kz-tabular forced-colors:border-[CanvasText]",
  {
    variants: {
      tone: {
        ready: "bg-status-ready-bg text-status-ready",
        warning: "bg-status-warning-bg text-status-warning",
        error: "bg-status-error-bg text-status-error",
        info: "bg-turquoise-soft text-turquoise",
        neutral: "border-border bg-secondary text-muted-foreground"
      }
    },
    defaultVariants: {
      tone: "neutral"
    }
  }
)

const DOT_TONES: Record<NonNullable<VariantProps<typeof statusBadgeVariants>["tone"]>, string> = {
  ready: "bg-status-ready",
  warning: "bg-status-warning",
  error: "bg-status-error",
  info: "bg-turquoise",
  neutral: "bg-muted-foreground"
}

/**
 * Semantic status indicator for deployments, databases, caches, and domains.
 * Uses both shape (dot/border) and text alongside colour so state never
 * relies on colour alone.
 */
function StatusBadge({
  className,
  tone = "neutral",
  dot,
  children,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof statusBadgeVariants> & {
    /** Show a leading status dot. Defaults to true for active tones and false for neutral labels (such as "Скоро"). */
    dot?: boolean
  }) {
  const resolvedTone = tone ?? "neutral"
  const showDot = dot ?? resolvedTone !== "neutral"

  return (
    <span
      data-slot="status-badge"
      data-tone={resolvedTone}
      className={cn(statusBadgeVariants({ tone: resolvedTone }), className)}
      {...props}
    >
      {showDot && (
        <span
          aria-hidden="true"
          className={cn(
            "size-1.5 shrink-0 rounded-full forced-colors:bg-[CanvasText]",
            DOT_TONES[resolvedTone]
          )}
        />
      )}
      {children}
    </span>
  )
}

export { StatusBadge, statusBadgeVariants }
