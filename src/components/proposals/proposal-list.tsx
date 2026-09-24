"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronRight, FileText, TriangleAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Card, CardContent } from "@/components/ui/card";
import { StateBlock } from "@/components/shared/status-message";
import { listProposals } from "@/lib/proposals/api";
import type { ProposalSummary } from "@/lib/proposals/mappers";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function preview(text: string, maxLength = 200): string {
  const trimmed = text.trim();
  return trimmed.length > maxLength ? `${trimmed.slice(0, maxLength)}…` : trimmed;
}

export function ProposalList() {
  const [proposals, setProposals] = useState<ProposalSummary[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    listProposals()
      .then((result) => {
        if (!cancelled) setProposals(result);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load proposals");
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (error) {
    return (
      <Card>
        <CardContent className="p-0">
          <StateBlock
            icon={TriangleAlert}
            tone="error"
            title="Couldn't load your proposals"
            description={error}
          />
        </CardContent>
      </Card>
    );
  }

  if (!proposals) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center gap-2 py-14 text-sm text-muted-foreground">
          <Spinner />
          Loading your proposals…
        </CardContent>
      </Card>
    );
  }

  if (proposals.length === 0) {
    return (
      <Card>
        <CardContent className="p-0">
          <StateBlock
            icon={FileText}
            title="No proposals yet"
            description="Once you generate one, it'll be saved here so you can come back to it."
            action={
              <Button asChild>
                <Link href="/">Generate a proposal</Link>
              </Button>
            }
          />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="p-0" size="sm">
      <CardContent className="divide-y divide-border p-0">
        {proposals.map((proposal) => (
          <Link
            key={proposal.id}
            href={`/proposals/${proposal.id}`}
            className="group flex items-start gap-3 px-4 py-3.5 outline-none transition-colors first:rounded-t-lg last:rounded-b-lg hover:bg-muted/50 focus-visible:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset sm:px-5"
          >
            {/* Title and date share a row; the company gets its own line so a
                wrapped title never orphans a separator at a line start. */}
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="min-w-0 font-medium break-words text-foreground">
                  {proposal.jobTitle || "Untitled proposal"}
                </h2>
                <span className="shrink-0 text-xs whitespace-nowrap text-muted-foreground">
                  {formatDate(proposal.createdAt)}
                </span>
              </div>
              {proposal.companyName ? (
                <p className="truncate text-sm text-muted-foreground">
                  {proposal.companyName}
                </p>
              ) : null}
              <p className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                {preview(proposal.proposalText)}
              </p>
            </div>

            <ChevronRight className="mt-0.5 size-4 shrink-0 self-center text-muted-foreground/50 transition-transform group-hover:translate-x-0.5 group-hover:text-muted-foreground" />
          </Link>
        ))}
      </CardContent>
    </Card>
  );
}
