import { Slot } from "@radix-ui/react-slot"
import * as React from "react"

import { cn } from "@/lib/utils"

import "./button.css"

type ButtonVariant =
  | "default"
  | "brand"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | "link"
type ButtonSize = "default" | "sm" | "lg" | "icon"
type ButtonShape = "pill" | "rounded"

function buttonVariants({
  variant = "default",
  size = "default",
  shape = "pill",
  className
}: {
  variant?: ButtonVariant
  size?: ButtonSize
  shape?: ButtonShape
  className?: string
} = {}) {
  return cn(
    "kz-btn",
    variant !== "default" && `kz-btn--${variant}`,
    size !== "default" && `kz-btn--${size}`,
    shape !== "pill" && `kz-btn--${shape}`,
    className
  )
}

function Button({
  className,
  variant = "default",
  size = "default",
  shape = "pill",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & {
  variant?: ButtonVariant
  size?: ButtonSize
  shape?: ButtonShape
  asChild?: boolean
}) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={buttonVariants({ variant, size, shape, className })}
      {...props}
    />
  )
}

export { Button, buttonVariants, type ButtonShape, type ButtonSize, type ButtonVariant }
