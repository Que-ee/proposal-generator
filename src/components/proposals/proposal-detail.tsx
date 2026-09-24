"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Copy,
  FileQuestion,
  TriangleAlert,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Card, CardContent } from "@/components/ui/card";
import { StateBlock, StatusMessage } from "@/components/shared/status-message";
import { getProposalSummary } from "@/lib/proposals/api";
import type { ProposalSummary } from "@/lib/proposals/mappers";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function ProposalDetail({ id }: { id: string }) {
  const [proposal, setProposal] = useState<ProposalSummary | null | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    getProposalSummary(id)
      .then((result) => {
        if (!cancelled) setProposal(result);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Failed to load proposal");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  async function handleCopy() {
    if (!proposal) return;
    try {
      await navigator.clipboard.writeText(proposal.proposalText);
      setCopied(true);
      setCopyError(null);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyError("Couldn't copy — your browser may be blocking clipboard access.");
    }
  }

  const backLink = (
    <Link
      href="/proposals"
      className="-ml-1 inline-flex w-fit items-center gap-1.5 rounded-md px-1 py-0.5 text-sm text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <ArrowLeft className="size-4" />
      Back to proposals
    </Link>
  );

  if (error) {
    return (
      <div className="flex flex-col gap-4">
        {backLink}
        <Card>
          <CardContent className="p-0">
            <StateBlock
              icon={TriangleAlert}
              tone="error"
              title="Couldn't load this proposal"
              description={error}
            />
          </CardContent>
        </Card>
      </div>
    );
  }

  if (proposal === undefined) {
    return (
      <div className="flex flex-col gap-4">
        {backLink}
        <Card>
          <CardContent className="flex items-center justify-center gap-2 py-14 text-sm text-muted-foreground">
            <Spinner />
            Loading proposal…
          </CardContent>
        </Card>
      </div>
    );
  }

  if (proposal === null) {
    return (
      <div className="flex flex-col gap-4">
        {backLink}
        <Card>
          <CardContent className="p-0">
            <StateBlock
              icon={FileQuestion}
              title="This proposal doesn't exist"
              description="It may have been removed, or the link could be wrong."
              action={
                <Button asChild variant="outline">
                  <Link href="/proposals">Back to proposals</Link>
                </Button>
              }
            />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {backLink}

      <header className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div className="flex min-w-0 flex-col gap-1.5">
          <h1 className="text-xl font-semibold tracking-tight break-words sm:text-2xl">
            {proposal.jobTitle || "Untitled proposal"}
          </h1>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
            {proposal.companyName ? (
              <>
                <span className="break-words">{proposal.companyName}</span>
                <span aria-hidden="true">·</span>
              </>
            ) : null}
            <span>{formatDate(proposal.createdAt)}</span>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <Button type="button" onClick={handleCopy}>
            {copied ? <Check /> : <Copy />}
            {copied ? "Copied" : "Copy proposal"}
          </Button>
        </div>
      </header>

      {copyError ? <StatusMessage tone="error">{copyError}</StatusMessage> : null}

      <Card>
        <CardContent>
          <p className="max-w-[68ch] text-[15px] leading-7 whitespace-pre-wrap text-foreground">
            {proposal.proposalText}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
