"use client";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { SectionCard } from "@/components/shared/section-card";

export function JobInputPanel({
  jobPost,
  onChange,
  onAnalyze,
  analyzing,
  disabled,
}: {
  jobPost: string;
  onChange: (value: string) => void;
  onAnalyze: () => void;
  analyzing: boolean;
  disabled: boolean;
}) {
  const isEmpty = jobPost.trim().length === 0;

  return (
    <SectionCard
      step={1}
      stepActive={isEmpty}
      title="Job post"
      description="Paste the listing you want to respond to."
      footer={
        <div className="flex items-center justify-between gap-3">
          <span className="type-caption text-muted-foreground">
            {isEmpty ? "Nothing pasted yet" : `${jobPost.trim().length} characters`}
          </span>
          <Button
            type="button"
            onClick={onAnalyze}
            disabled={disabled || isEmpty}
            loading={analyzing}
            loadingText="Analysing…"
          >
            Analyse job
          </Button>
        </div>
      }
    >
      {/* The shared Textarea sets `field-sizing: content`, which makes the
          browser ignore `rows` — so the paste target needs a min-height to
          hold its shape while empty (taller than the DS 96px default, since
          it receives a whole job listing). `rows` matches it for browsers
          without field-sizing support. */}
      <Textarea
        value={jobPost}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste the job post here…"
        rows={9}
        className="min-h-56 resize-y"
        disabled={disabled}
        aria-label="Job description"
      />
    </SectionCard>
  );
}
