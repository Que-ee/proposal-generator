import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/**
 * The standard panel: a card with an optional numbered step marker, a title,
 * a supporting line, and an optional trailing action. Used for every grouped
 * section so the generator's steps and the profile's sections share one
 * rhythm instead of each card inventing its own header.
 */
export function SectionCard({
  step,
  stepActive = false,
  title,
  description,
  action,
  footer,
  className,
  contentClassName,
  children,
}: {
  step?: number;
  stepActive?: boolean;
  title: string;
  description?: string;
  action?: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
  contentClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <Card className={className}>
      <CardHeader className="gap-1">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-2.5">
            {step !== undefined ? (
              <span
                aria-hidden="true"
                className={cn(
                  "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full type-meta font-semibold tabular-nums ds-transition",
                  stepActive
                    ? "bg-primary text-primary-foreground"
                    : "bg-surface-muted text-muted-foreground"
                )}
              >
                {step}
              </span>
            ) : null}
            <div className="flex min-w-0 flex-col gap-0.5">
              <CardTitle>{title}</CardTitle>
              {description ? (
                <p className="type-caption text-muted-foreground">
                  {description}
                </p>
              ) : null}
            </div>
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
      </CardHeader>
      <CardContent className={cn("flex flex-col gap-4", contentClassName)}>
        {children}
      </CardContent>
      {footer ? (
        // data-slot lets Card drop its own bottom padding so the bar sits flush.
        <div
          data-slot="card-footer"
          className="border-t border-border-subtle bg-background px-(--card-spacing) py-3"
        >
          {footer}
        </div>
      ) : null}
    </Card>
  );
}
