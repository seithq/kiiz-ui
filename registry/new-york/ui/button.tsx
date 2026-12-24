import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 text-sm font-medium whitespace-nowrap transition-[background-color,color,border-color,box-shadow,opacity,transform] duration-150 ease-out outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive motion-reduce:transition-none motion-reduce:active:scale-100 forced-colors:border forced-colors:border-[ButtonBorder] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground shadow-sm hover:opacity-88",
        brand:
          "bg-brand text-brand-foreground shadow-[inset_0_0_0_1.5px_var(--brand-ring)] hover:bg-red-600 dark:text-slate-50 dark:hover:bg-red-500",
        destructive:
          "bg-destructive text-destructive-foreground shadow-sm hover:opacity-90 focus-visible:ring-destructive",
        outline:
          "border border-border bg-background text-foreground shadow-sm hover:border-input hover:bg-secondary",
        secondary: "bg-secondary text-secondary-foreground hover:bg-surface-strong",
        ghost: "text-foreground hover:bg-secondary",
        link: "text-link underline-offset-4 hover:underline"
      },
      shape: {
        default: "rounded-md",
        pill: "rounded-full"
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 px-3 text-small has-[>svg]:px-2.5",
        lg: "h-11 px-6 text-body-lg has-[>svg]:px-5",
        icon: "size-9"
      }
    },
    compoundVariants: [
      {
        variant: "brand",
        shape: "default",
        className: "rounded-full"
      }
    ],
    defaultVariants: {
      variant: "default",
      shape: "default",
      size: "default"
    }
  }
)

function Button({
  className,
  variant,
  shape,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, shape, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
