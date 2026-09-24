"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { TriangleAlert, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Card, CardContent } from "@/components/ui/card";
import { StateBlock } from "@/components/shared/status-message";
import { getMyProfile } from "@/lib/profile/api";
import { analyzeJob, generateProposal } from "@/lib/ai/client";
import { createProposal, saveProposalEdit } from "@/lib/proposals/api";
import { detectJobTitleAndCompany } from "@/lib/proposals/detect";
import type { FreelancerProfile, JobAnalysis, Proposal } from "@/types";
import { JobInputPanel } from "./job-input-panel";
import { AnalysisPanel } from "./analysis-panel";
import { ProposalPanel } from "./proposal-panel";

type AsyncStatus = "idle" | "loading" | "success" | "error";
type SaveStatus = "idle" | "saving" | "saved" | "error";

export function GeneratorWorkspace() {
  const [profile, setProfile] = useState<FreelancerProfile | null>(null);
  const [profileStatus, setProfileStatus] = useState<AsyncStatus>("loading");

  const [jobPost, setJobPost] = useState("");

  const [analysisStatus, setAnalysisStatus] = useState<AsyncStatus>("idle");
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<JobAnalysis | null>(null);

  const [generationStatus, setGenerationStatus] = useState<AsyncStatus>("idle");
  const [generationError, setGenerationError] = useState<string | null>(null);
  const [proposalText, setProposalText] = useState<string | null>(null);
  const [savedProposal, setSavedProposal] = useState<Proposal | null>(null);

  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [saveError, setSaveError] = useState<string | null>(null);

  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    getMyProfile()
      .then((existing) => {
        if (cancelled) return;
        setProfile(existing);
        setProfileStatus("success");
      })
      .catch(() => {
        if (cancelled) return;
        setProfileStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleAnalyze() {
    if (!profile || jobPost.trim().length === 0) return;

    setAnalysisStatus("loading");
    setAnalysisError(null);
    setAnalysis(null);
    setGenerationStatus("idle");
    setProposalText(null);
    setSavedProposal(null);

    try {
      const result = await analyzeJob(profile, jobPost);
      setAnalysis(result);
      setAnalysisStatus("success");
    } catch (error) {
      setAnalysisError(error instanceof Error ? error.message : "Analysis failed");
      setAnalysisStatus("error");
    }
  }

  async function runGeneration() {
    if (!profile || !analysis) return;

    setGenerationStatus("loading");
    setGenerationError(null);
    setSaveStatus("idle");
    setSaveError(null);

    try {
      const text = await generateProposal(profile, jobPost, analysis);
      setProposalText(text);
      setGenerationStatus("success");

      setSaveStatus("saving");
      try {
        const { jobTitle, companyName } = detectJobTitleAndCompany(jobPost);
        const saved = await createProposal({
          id: crypto.randomUUID(),
          profileId: profile.id,
          jobTitle,
          companyName,
          rawJobPost: jobPost,
          analysis,
          generatedProposal: text,
          editedProposal: null,
        });
        setSavedProposal(saved);
        setSaveStatus("saved");
      } catch (error) {
        setSaveStatus("error");
        setSaveError(error instanceof Error ? error.message : "Failed to save proposal");
      }
    } catch (error) {
      setGenerationError(error instanceof Error ? error.message : "Generation failed");
      setGenerationStatus("error");
    }
  }

  async function handleProposalBlur() {
    if (!savedProposal || proposalText === null) return;
    if (proposalText === (savedProposal.editedProposal ?? savedProposal.generatedProposal)) {
      return;
    }

    setSaveStatus("saving");
    setSaveError(null);
    try {
      const saved = await saveProposalEdit(savedProposal.id, proposalText);
      setSavedProposal(saved);
      setSaveStatus("saved");
    } catch (error) {
      setSaveStatus("error");
      setSaveError(error instanceof Error ? error.message : "Failed to save edit");
    }
  }

  async function handleCopy() {
    if (!proposalText) return;
    try {
      await navigator.clipboard.writeText(proposalText);
      setCopied(true);
      setCopyError(null);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopyError("Couldn't copy — your browser may be blocking clipboard access.");
    }
  }

  if (profileStatus === "loading") {
    return (
      <Card>
        <CardContent className="type-small flex items-center justify-center gap-2 py-14 text-muted-foreground">
          <Spinner />
          Loading your profile…
        </CardContent>
      </Card>
    );
  }

  if (profileStatus === "error") {
    return (
      <Card>
        <CardContent className="p-0">
          <StateBlock
            icon={TriangleAlert}
            tone="error"
            title="Couldn't load your profile"
            description="Check your Supabase configuration and try again."
          />
        </CardContent>
      </Card>
    );
  }

  if (!profile) {
    return (
      <Card>
        <CardContent className="p-0">
          <StateBlock
            icon={UserRound}
            title="Set up your profile first"
            description="Every proposal is grounded in your saved experience, so there's nothing to write from until your profile exists."
            action={
              <Button asChild>
                <Link href="/profile">Set up your profile</Link>
              </Button>
            }
          />
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,370px)_minmax(0,1fr)] lg:items-start">
      {/* The job post stays in view on wide screens while the analysis and
          the draft are read beside it. */}
      <div className="flex flex-col gap-6 lg:sticky lg:top-[calc(3.5rem+var(--ds-layout-gutter-small))]">
        <JobInputPanel
          jobPost={jobPost}
          onChange={setJobPost}
          onAnalyze={handleAnalyze}
          analyzing={analysisStatus === "loading"}
          disabled={false}
        />
      </div>

      <div className="flex flex-col gap-6">
        <AnalysisPanel
          analyzing={analysisStatus === "loading"}
          analysisError={analysisStatus === "error" ? analysisError : null}
          analysis={analysis}
          onGenerate={runGeneration}
          generating={generationStatus === "loading"}
        />

        <ProposalPanel
          generating={generationStatus === "loading"}
          generationError={generationStatus === "error" ? generationError : null}
          proposalText={proposalText}
          onChange={setProposalText}
          onBlur={handleProposalBlur}
          onRegenerate={runGeneration}
          onCopy={handleCopy}
          copied={copied}
          copyError={copyError}
          saveStatus={saveStatus}
          saveError={saveError}
        />
      </div>
    </div>
  );
}
