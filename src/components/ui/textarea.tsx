import * as React from "react"
import { cn } from "cn"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-(--ds-textarea-min-height) w-full rounded-ds-sm border border-border-control bg-surface px-3 py-2 text-(length:--ds-text-small) pointer-coarse:text-base leading-(--ds-leading-copy) text-foreground ds-transition ds-focus placeholder:text-muted-foreground hover:border-border-hover focus-visible:border-border-focus disabled:cursor-not-allowed disabled:border-border-subtle disabled:bg-disabled-background disabled:text-disabled-foreground aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
