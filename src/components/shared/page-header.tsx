import { cn } from "@/lib/utils";

/**
 * The one page-title treatment. Every route renders this so the distance
 * from nav to title to first section is identical everywhere.
 */
export function PageHeader({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-start sm:justify-between sm:gap-6",
        className
      )}
    >
      <div className="flex min-w-0 flex-col gap-2">
        <h1 className="type-page font-semibold text-foreground">
          {title}
        </h1>
        {description ? (
          <p className="type-small max-w-(--ds-reading-max) text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
