"use client";

import { Check, FileSearch, Minus, Sparkles, TriangleAlert } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { SectionCard } from "@/components/shared/section-card";
import { StateBlock } from "@/components/shared/status-message";
import type { JobAnalysis } from "@/types";

/** Micro-label above a group of chips — keeps the chips as the content. */
function Facet({
  label,
  icon: Icon,
  children,
}: {
  label: string;
  icon?: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="type-meta flex items-center gap-1.5 font-semibold tracking-[0.11em] text-muted-foreground uppercase">
        {Icon ? <Icon className="size-3.5" /> : null}
        {label}
      </h3>
      {children}
    </div>
  );
}

function Chips({
  items,
  variant = "secondary",
}: {
  items: string[];
  variant?: "secondary" | "default";
}) {
  if (items.length === 0) {
    return <p className="type-small text-muted-foreground">None identified.</p>;
  }
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <Badge key={item} variant={variant}>
          {item}
        </Badge>
      ))}
    </div>
  );
}

export function AnalysisPanel({
  analyzing,
  analysisError,
  analysis,
  onGenerate,
  generating,
}: {
  analyzing: boolean;
  analysisError: string | null;
  analysis: JobAnalysis | null;
  onGenerate: () => void;
  generating: boolean;
}) {
  if (analyzing) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-3 px-6 py-14 text-center">
          <span className="flex size-10 items-center justify-center rounded-full bg-surface-muted text-muted-foreground">
            <Spinner className="size-5" />
          </span>
          <p className="type-small font-semibold">Reading the job post</p>
          <p className="type-small text-muted-foreground">
            Comparing it against your saved profile…
          </p>
        </CardContent>
      </Card>
    );
  }

  if (analysisError) {
    return (
      <Card>
        <CardContent className="p-0">
          <StateBlock
            icon={TriangleAlert}
            tone="error"
            title="Couldn't analyse this job"
            description={analysisError}
          />
        </CardContent>
      </Card>
    );
  }

  if (!analysis) {
    return (
      <Card>
        <CardContent className="p-0">
          <StateBlock
            icon={FileSearch}
            title="No analysis yet"
            description="Paste a job post and analyse it to see how it lines up with your profile."
          />
        </CardContent>
      </Card>
    );
  }

  const hasGaps = analysis.missingExperience.length > 0;

  return (
    <SectionCard
      step={2}
      stepActive
      title="Fit analysis"
      description="How this role lines up with your saved profile."
      contentClassName="gap-5"
      footer={
        <div className="flex items-center justify-between gap-3">
          <span className="type-caption text-muted-foreground">
            Grounded in your saved profile
          </span>
          <Button
            type="button"
            onClick={onGenerate}
            loading={generating}
            loadingText="Generating…"
          >
            <Sparkles />
            Generate proposal
          </Button>
        </div>
      }
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Facet label="What they need">
          <Chips items={analysis.clientNeeds} />
        </Facet>
        <Facet label="Skills asked for">
          <Chips items={analysis.requiredSkills} />
        </Facet>
      </div>

      <Separator />

      <Facet label="Your strongest matches" icon={Check}>
        <Chips items={analysis.relevantProfileEvidence} variant="default" />
      </Facet>

      {hasGaps ? (
        <div className="rounded-ds-sm border border-border-subtle bg-background p-3">
          <Facet label="Not evidenced in your profile" icon={Minus}>
            <Chips items={analysis.missingExperience} />
          </Facet>
          <p className="type-caption mt-2.5 text-muted-foreground">
            The proposal won&apos;t claim any of these.
          </p>
        </div>
      ) : null}

      <div className="border-l-2 border-border pl-3">
        <h3 className="type-meta font-semibold tracking-[0.11em] text-muted-foreground uppercase">
          Suggested angle
        </h3>
        <p className="type-small mt-1 text-foreground">
          {analysis.proposalAngle}
        </p>
      </div>
    </SectionCard>
  );
}
