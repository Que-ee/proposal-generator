import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const badgeVariants = cva(
  "group/badge inline-flex w-fit shrink-0 items-center gap-1 overflow-hidden rounded-ds-xs border border-transparent px-2 py-0.5 type-meta font-medium whitespace-nowrap ds-transition ds-focus [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        // DS neutral badge is the base look; existing call sites use `secondary`.
        secondary:
          "bg-surface-muted text-foreground-secondary [a]:hover:bg-surface-active",
        default:
          "bg-primary-subtle text-primary [a]:hover:bg-primary-subtle-hover",
        destructive:
          "bg-destructive-subtle text-destructive",
        outline:
          "border-border-subtle text-foreground-secondary [a]:hover:bg-surface-muted",
        ghost:
          "text-foreground-secondary hover:bg-surface-muted",
        link: "text-primary underline-offset-4 hover:underline",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "span"

  return (
    <Comp
      data-slot="badge"
      data-variant={variant}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  )
}

export { Badge, badgeVariants }
