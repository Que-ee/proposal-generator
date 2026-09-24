"use client";

import { CheckCircle2, TriangleAlert } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

/**
 * Inline feedback beside an action — saving, saved, failed. Every status row
 * in the app renders this, so icon size, gap and tone stay identical whether
 * it sits under the profile form or the proposal editor.
 */
export function StatusMessage({
  tone,
  children,
  className,
}: {
  tone: "pending" | "success" | "error";
  children: React.ReactNode;
  className?: string;
}) {
  const Icon = tone === "success" ? CheckCircle2 : TriangleAlert;

  return (
    <span
      role={tone === "error" ? "alert" : "status"}
      className={cn(
        "type-label flex items-center gap-1.5",
        tone === "error"
          ? "text-destructive"
          : tone === "success"
            ? "text-success"
            : "text-muted-foreground",
        className
      )}
    >
      {tone === "pending" ? (
        <Spinner />
      ) : (
        <Icon
          className="size-3.5 shrink-0"
        />
      )}
      {children}
    </span>
  );
}

/**
 * A blocking state that replaces a region's content: failed loads, and the
 * "nothing here yet" cases. One shell keeps them visually related.
 */
export function StateBlock({
  icon: Icon,
  title,
  description,
  action,
  tone = "neutral",
  className,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description?: string;
  action?: React.ReactNode;
  tone?: "neutral" | "error";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center gap-3 px-6 py-14 text-center",
        className
      )}
    >
      <span
        className={cn(
          "flex size-10 items-center justify-center rounded-full",
          tone === "error"
            ? "bg-destructive-subtle text-destructive"
            : "bg-surface-muted text-muted-foreground"
        )}
      >
        <Icon className="size-5" />
      </span>
      <div className="flex flex-col gap-1">
        <p
          className={cn(
            "type-small font-semibold",
            tone === "error" ? "text-destructive" : "text-foreground"
          )}
        >
          {title}
        </p>
        {description ? (
          <p className="type-small mx-auto max-w-sm text-muted-foreground">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="mt-1">{action}</div> : null}
    </div>
  );
}
