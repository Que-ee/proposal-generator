import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

// Figma "Buttons" board is the visual source of truth. Sizes own all geometry
// (height, padding, gap, type, icon slot); variants only change colour, so a
// given size is identical across variants.

// The DS has one bordered low-emphasis button ("secondary"). It is the only
// variant with a border, as in Figma; the border stays (transparent when
// focused/disabled) so its width never shifts between states.
// `outline` is a TEMPORARY COMPATIBILITY ALIAS of `secondary` (same class
// string, so they cannot drift). Consolidate call sites in the Phase 9 cleanup.
const secondaryLook =
  "border border-button-secondary-border bg-button-secondary text-foreground hover:bg-button-secondary-hover active:bg-button-secondary-active focus-visible:border-transparent focus-visible:bg-button-secondary-hover"

const sizeSm =
  "min-h-(--ds-control-sm) gap-(--ds-button-gap-sm) px-(--ds-button-padding-sm) type-label font-medium [--ds-button-icon:var(--ds-icon-sm)] [--ds-button-loader:var(--ds-icon-sm)]"
const sizeIconSm =
  "min-h-(--ds-control-sm) w-(--ds-control-sm) p-0 pointer-coarse:min-w-(--ds-touch-target) [--ds-button-icon:var(--ds-icon-lg)]"

const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 items-center justify-center rounded-ds-sm whitespace-nowrap select-none ds-transition ds-button-focus disabled:cursor-not-allowed aria-disabled:cursor-not-allowed data-loading:pointer-events-none pointer-coarse:min-h-(--ds-touch-target) [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-(--ds-button-icon)",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active",
        secondary: secondaryLook,
        outline: secondaryLook, // temporary alias of `secondary` — see above
        ghost:
          "bg-transparent text-foreground hover:bg-button-ghost-hover active:bg-button-ghost-active data-loading:text-disabled-foreground",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive-hover active:bg-destructive-active",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        sm: sizeSm,
        default:
          "min-h-(--ds-control-md) gap-(--ds-button-gap-md) px-(--ds-button-padding-md) type-label font-medium [--ds-button-icon:var(--ds-icon-sm)] [--ds-button-loader:var(--ds-icon-sm)]",
        lg: "min-h-(--ds-control-lg) gap-(--ds-button-gap-lg) px-(--ds-button-padding-lg) type-small font-normal [--ds-button-icon:var(--ds-icon-lg)] [--ds-button-loader:var(--ds-icon-xl)]",
        /** @deprecated alias of `sm`; do not use in new code. */
        xs: sizeSm,
        // Icon-only buttons are not on the Figma board; kept for existing usages.
        icon: "min-h-(--ds-control-md) w-(--ds-control-md) p-0 pointer-coarse:min-w-(--ds-touch-target) [--ds-button-icon:var(--ds-icon-lg)]",
        "icon-sm": sizeIconSm,
        /** @deprecated alias of `icon-sm`; do not use in new code. */
        "icon-xs": sizeIconSm,
        "icon-lg":
          "min-h-(--ds-control-lg) w-(--ds-control-lg) p-0 [--ds-button-icon:var(--ds-icon-lg)]",
      },
    },
    compoundVariants: [
      {
        // Disabled is the same flat treatment for every filled/bordered
        // variant. A loading button is aria-disabled too, but keeps its
        // variant look, so it is excluded via aria-busy.
        variant: ["default", "outline", "secondary", "ghost", "destructive"],
        className:
          "disabled:border-transparent disabled:bg-disabled-background disabled:text-disabled-foreground aria-disabled:not-aria-busy:border-transparent aria-disabled:not-aria-busy:bg-disabled-background aria-disabled:not-aria-busy:text-disabled-foreground",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const LOADER_DELAYS = [
  "",
  "[animation-delay:calc(var(--ds-duration-spinner)*-2/3)]",
  "[animation-delay:calc(var(--ds-duration-spinner)*-1/3)]",
]

// Sits in the icon slot (14 / 14 / 20px per size, as in Figma) and uses currentColor.
function ButtonLoader() {
  return (
    <span
      aria-hidden="true"
      data-slot="button-loader"
      className="inline-flex size-(--ds-button-loader,var(--ds-button-icon)) shrink-0 items-center justify-center gap-px"
    >
      {LOADER_DELAYS.map((delay, i) => (
        <span
          key={i}
          className={cn(
            "size-(--ds-button-loader-dot) rounded-full bg-current [animation:ds-button-dot_var(--ds-duration-spinner)_steps(1,end)_infinite]",
            delay
          )}
        />
      ))}
    </span>
  )
}

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    /** Real loading state: blocks clicks, keeps focus and the variant look. */
    loading?: boolean
    /** Label shown while loading — use the progressive verb ("Generating…"). */
    loadingText?: React.ReactNode
  }

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  loading = false,
  loadingText,
  onClick,
  children,
  "aria-busy": ariaBusy,
  "aria-disabled": ariaDisabled,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot.Root : "button"
  const isLoading = loading && !asChild

  return (
    <Comp
      {...props}
      data-slot="button"
      data-variant={variant}
      data-size={size}
      data-loading={isLoading || undefined}
      aria-busy={isLoading || ariaBusy || undefined}
      aria-disabled={isLoading || ariaDisabled || undefined}
      className={cn(buttonVariants({ variant, size, className }))}
      onClick={
        isLoading
          ? (event: React.MouseEvent<HTMLButtonElement>) => event.preventDefault()
          : onClick
      }
    >
      {isLoading ? (
        <>
          {loadingText ?? children}
          <ButtonLoader />
        </>
      ) : (
        children
      )}
    </Comp>
  )
}

export { Button, buttonVariants }
