import * as React from "react"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "h-(--ds-control-md) w-full min-w-0 rounded-ds-sm border border-border-control bg-surface px-3 type-small pointer-coarse:text-base text-foreground ds-transition ds-focus file:inline-flex file:h-6 file:border-0 file:bg-transparent file:type-caption file:font-medium file:text-foreground placeholder:text-muted-foreground hover:border-border-hover focus-visible:border-border-focus pointer-coarse:h-(--ds-touch-target) disabled:cursor-not-allowed disabled:border-border-subtle disabled:bg-disabled-background disabled:text-disabled-foreground aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Input }
