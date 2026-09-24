"use client";

import { Check, Copy, RefreshCw, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { SectionCard } from "@/components/shared/section-card";
import { StateBlock, StatusMessage } from "@/components/shared/status-message";

export function ProposalPanel({
  generating,
  generationError,
  proposalText,
  onChange,
  onBlur,
  onRegenerate,
  onCopy,
  copied,
  copyError,
  saveStatus,
  saveError,
}: {
  generating: boolean;
  generationError: string | null;
  proposalText: string | null;
  onChange: (value: string) => void;
  onBlur: () => void;
  onRegenerate: () => void;
  onCopy: () => void;
  copied: boolean;
  copyError: string | null;
  saveStatus: "idle" | "saving" | "saved" | "error";
  saveError: string | null;
}) {
  if (generationError) {
    return (
      <Card>
        <CardContent className="p-0">
          <StateBlock
            icon={TriangleAlert}
            tone="error"
            title="Couldn't generate a proposal"
            description={generationError}
          />
        </CardContent>
      </Card>
    );
  }

  if (proposalText === null) {
    return null;
  }

  const wordCount = proposalText.trim()
    ? proposalText.trim().split(/\s+/).length
    : 0;

  return (
    <SectionCard
      step={3}
      stepActive
      title="Proposal"
      description="Edit it here — your changes are saved automatically."
      action={
        <span className="type-caption tabular-nums text-muted-foreground">
          {wordCount} words
        </span>
      }
      footer={
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <Button type="button" onClick={onCopy}>
            {copied ? <Check /> : <Copy />}
            {copied ? "Copied" : "Copy proposal"}
          </Button>

          <Button
            type="button"
            variant="secondary"
            onClick={onRegenerate}
            loading={generating}
            loadingText="Regenerating…"
          >
            <RefreshCw />
            Regenerate
          </Button>

          <div className="ml-auto flex flex-wrap items-center gap-x-3 gap-y-1">
            {saveStatus === "saving" ? (
              <StatusMessage tone="pending">Saving…</StatusMessage>
            ) : null}
            {saveStatus === "saved" ? (
              <StatusMessage tone="success">Saved</StatusMessage>
            ) : null}
            {saveStatus === "error" ? (
              <StatusMessage tone="error">
                Couldn&apos;t save: {saveError}
              </StatusMessage>
            ) : null}
            {copyError ? (
              <StatusMessage tone="error">{copyError}</StatusMessage>
            ) : null}
          </div>
        </div>
      }
    >
      <Textarea
        value={proposalText}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        rows={12}
        className="min-h-72 resize-y text-(length:--ds-text-body) leading-(--ds-line-body)"
        disabled={generating}
        aria-label="Proposal text"
      />
    </SectionCard>
  );
}
