"use client";

import { cloneElement, isValidElement, useId } from "react";
import { TriangleAlert } from "lucide-react";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

/**
 * Standard label + control + validation-error layout used across forms.
 * Feature code should reach for this instead of hand-rolling label/error
 * markup around shadcn primitives directly. When `error` is set, a single
 * native control child is marked aria-invalid (which drives the DS error
 * border) and linked to the message via aria-describedby.
 */
export function Field({
  label,
  htmlFor,
  error,
  hint,
  className,
  children,
}: {
  label: string;
  htmlFor?: string;
  error?: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const messageId = useId();
  const control =
    error && isValidElement<Record<string, unknown>>(children)
      ? cloneElement(children, {
          "aria-invalid": true,
          "aria-describedby": messageId,
        })
      : children;

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <Label htmlFor={htmlFor}>{label}</Label>
      {control}
      {hint && !error ? (
        <p className="type-caption text-muted-foreground">{hint}</p>
      ) : null}
      {error ? (
        <p
          id={messageId}
          className="type-caption flex items-center gap-1 text-destructive"
        >
          <TriangleAlert className="size-3.5 shrink-0" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
