import { cn } from "@/lib/utils";

/**
 * The one page container: DS gutters (16px small / 32px from `sm`), DS
 * vertical rhythm, and one of two widths. `wide` is the DS content width;
 * `narrow` is the single-column width for forms, lists and reading views.
 * Renders the page's <main> landmark.
 */
export function PageContainer({
  width = "narrow",
  className,
  children,
}: {
  width?: "wide" | "narrow";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <main
      className={cn(
        "mx-auto w-full px-(--ds-layout-gutter-small) py-8 sm:px-(--ds-layout-gutter) sm:py-10",
        width === "wide"
          ? "max-w-(--app-page-max)"
          : "max-w-(--app-page-narrow-max)",
        className
      )}
    >
      {children}
    </main>
  );
}
