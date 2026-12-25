import * as React from "react"

import { cn } from "@/lib/utils"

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
  return cn(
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
      className={cn("kz-card-header", className)}
      {...props}
    />
  )
}

function SurfaceCardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return <h3 data-slot="surface-card-title" className={cn("kz-card-title", className)} {...props} />
}

function SurfaceCardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p data-slot="surface-card-description" className={cn("kz-card-desc", className)} {...props} />
  )
}

function SurfaceCardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="surface-card-action" className={cn("kz-card-action", className)} {...props} />
  )
}

function SurfaceCardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div data-slot="surface-card-content" className={cn("kz-card-content", className)} {...props} />
  )
}

function SurfaceCardFooter({ className, ...props }: React.ComponentProps<"footer">) {
  return (
    <footer
      data-slot="surface-card-footer"
      className={cn("kz-card-footer", className)}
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
