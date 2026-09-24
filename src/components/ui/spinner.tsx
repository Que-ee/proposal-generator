import * as React from "react"
import { cn } from "cn"

// DS spinner: 14px ring, 1.5px stroke, 35% track. Uses currentColor so it
// reads correctly on a primary button (on-primary text) and on plain surfaces.
function Spinner({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      role="presentation"
      aria-hidden="true"
      data-slot="spinner"
      className={cn(
        "inline-block size-(--ds-spinner-size) shrink-0 animate-spin rounded-full border-(length:--ds-spinner-stroke) border-current/35 border-t-current [animation-duration:var(--ds-duration-spinner)] motion-reduce:border-r-current",
        className
      )}
      {...props}
    />
  )
}

export { Spinner }
