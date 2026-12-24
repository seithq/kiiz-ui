import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import { cn } from "@/lib/utils"

const surfaceCardVariants = cva(
  "relative overflow-hidden border border-border bg-card text-card-foreground shadow-sm",
  {
    variants: {
      density: {
        default: "rounded-xl",
        editorial: "rounded-3xl"
      },
      glow: {
        none: "",
        turquoise:
          "bg-[radial-gradient(120%_70%_at_50%_0%,var(--turquoise-soft)_0%,transparent_72%)]",
        coral:
          "bg-[radial-gradient(120%_70%_at_50%_0%,var(--red-100)_0%,transparent_72%)] dark:bg-none"
      }
    },
    defaultVariants: {
      density: "default",
      glow: "none"
    }
  }
)

/**
 * Hairline surface card for Console resource panels and Landing bento blocks.
 * Avoid nesting SurfaceCard inside another SurfaceCard — separate internal
 * rows with whitespace or hairline dividers instead.
 */
function SurfaceCard({
  className,
  density,
  glow,
  ...props
}: React.ComponentProps<"section"> & VariantProps<typeof surfaceCardVariants>) {
  return (
    <section
      data-slot="surface-card"
      className={cn(surfaceCardVariants({ density, glow }), className)}
      {...props}
    />
  )
}

function SurfaceCardHeader({ className, ...props }: React.ComponentProps<"header">) {
  return (
    <header
      data-slot="surface-card-header"
      className={cn("flex items-start justify-between gap-4 px-6 pt-6 pb-3", className)}
      {...props}
    />
  )
}

function SurfaceCardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="surface-card-title"
      className={cn("text-h3 tracking-tight text-card-foreground", className)}
      {...props}
    />
  )
}

function SurfaceCardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="surface-card-description"
      className={cn("text-body text-muted-foreground", className)}
      {...props}
    />
  )
}

function SurfaceCardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="surface-card-content"
      className={cn("px-6 pb-6 text-body", className)}
      {...props}
    />
  )
}

function SurfaceCardFooter({ className, ...props }: React.ComponentProps<"footer">) {
  return (
    <footer
      data-slot="surface-card-footer"
      className={cn(
        "flex items-center justify-between gap-3 border-t border-border px-6 py-4 text-small text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

export {
  SurfaceCard,
  SurfaceCardContent,
  SurfaceCardDescription,
  SurfaceCardFooter,
  SurfaceCardHeader,
  SurfaceCardTitle,
  surfaceCardVariants
}
