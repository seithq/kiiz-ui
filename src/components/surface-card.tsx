import * as React from "react"

import { cx } from "../lib/cx"

import "./surface-card.css"

type SurfaceCardGlow = "none" | "turquoise" | "coral"
type SurfaceCardDensity = "default" | "editorial"

function surfaceCardVariants({
  glow = "none",
  density = "default",
  className
}: {
  glow?: SurfaceCardGlow
  density?: SurfaceCardDensity
  className?: string
} = {}) {
  return cx(
    "kz-card",
    glow !== "none" && `kz-card--${glow}`,
    density !== "default" && `kz-card--${density}`,
    className
  )
}

function SurfaceCard({
  className,
  glow = "none",
  density = "default",
  ...props
}: React.ComponentProps<"article"> & {
  glow?: SurfaceCardGlow
  density?: SurfaceCardDensity
}) {
  return (
    <article
      data-slot="surface-card"
      className={surfaceCardVariants({ glow, density, className })}
      {...props}
    />
  )
}

function SurfaceCardHeader({ className, ...props }: React.ComponentProps<"header">) {
  return (
    <header
      data-slot="surface-card-header"
      className={cx("kz-card-header", className)}
      {...props}
    />
  )
}

function SurfaceCardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 data-slot="surface-card-title" className={cx("kz-card-title", className)} {...props} />
}

function SurfaceCardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p data-slot="surface-card-description" className={cx("kz-card-desc", className)} {...props} />
  )
}

function SurfaceCardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="surface-card-action" className={cx("kz-card-action", className)} {...props} />
  )
}

function SurfaceCardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="surface-card-content" className={cx("kz-card-content", className)} {...props} />
  )
}

function SurfaceCardFooter({ className, ...props }: React.ComponentProps<"footer">) {
  return (
    <footer
      data-slot="surface-card-footer"
      className={cx("kz-card-footer", className)}
      {...props}
    />
  )
}

export {
  SurfaceCard,
  SurfaceCardAction,
  SurfaceCardContent,
  SurfaceCardDescription,
  SurfaceCardFooter,
  SurfaceCardHeader,
  SurfaceCardTitle,
  surfaceCardVariants,
  type SurfaceCardDensity,
  type SurfaceCardGlow
}
