import * as React from "react"

import { cn } from "@/lib/utils"

import "./status-badge.css"

type StatusTone = "ready" | "warning" | "error" | "info" | "neutral"

function statusBadgeVariants({
  tone = "neutral",
  className
}: {
  tone?: StatusTone
  className?: string
} = {}) {
  return cn("kz-badge", tone !== "neutral" && `kz-badge--${tone}`, className)
}

function StatusIndicator({ tone }: { tone: StatusTone }) {
  if (tone === "ready") {
    return <span aria-hidden="true" className="kz-badge-halo" />
  }

  if (tone === "warning") {
    return (
      <svg aria-hidden="true" viewBox="-4 -19.9 34 34" className="kz-badge-spin">
        <path d="M0 0 A13 13 0 0 1 26 0 A7.2 7.2 0 0 1 11.6 0" />
      </svg>
    )
  }

  if (tone === "info") {
    return <span aria-hidden="true" className="kz-badge-diamond" />
  }

  if (tone === "error") {
    return (
      <svg aria-hidden="true" viewBox="0 0 12 12" className="kz-badge-cross">
        <path d="M3 3l6 6M9 3l-6 6" />
      </svg>
    )
  }

  return <span aria-hidden="true" className="kz-badge-dot" />
}

/**
 * Semantic status indicator for deployments, databases, caches, and domains.
 * Pairs a hairline specular border with a distinct indicator per state (halo
 * dot for ready, miniature spinning Шимай curl for warning/building, diamond
 * for info, cross for error, dashed outline for neutral/upcoming).
 */
function StatusBadge({
  className,
  tone = "neutral",
  dot,
  children,
  ...props
}: React.ComponentProps<"span"> & {
  tone?: StatusTone
  /** Show the leading status indicator. Defaults to true for active tones and false for neutral labels (such as "Скоро"). */
  dot?: boolean
}) {
  const showIndicator = dot ?? tone !== "neutral"

  return (
    <span
      data-slot="status-badge"
      data-tone={tone}
      className={statusBadgeVariants({ tone, className })}
      {...props}
    >
      {showIndicator && <StatusIndicator tone={tone} />}
      {children}
    </span>
  )
}

export { StatusBadge, statusBadgeVariants, type StatusTone }
