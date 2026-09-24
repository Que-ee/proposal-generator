"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionCard } from "@/components/shared/section-card";
import { ExperienceEntryCard } from "./experience-entry-card";
import type { ExperienceEntry } from "@/types";

function emptyEntry(): ExperienceEntry {
  return {
    id: crypto.randomUUID(),
    title: "",
    company: "",
    role: "",
    description: "",
    skills: [],
    evidence: [],
  };
}

export function ExperienceSection({
  entries,
  errors,
  onChange,
}: {
  entries: ExperienceEntry[];
  errors: Record<string, Record<string, string>>;
  onChange: (entries: ExperienceEntry[]) => void;
}) {
  function updateAt(index: number, patch: Partial<ExperienceEntry>) {
    onChange(
      entries.map((entry, i) => (i === index ? { ...entry, ...patch } : entry))
    );
  }

  function removeAt(index: number) {
    onChange(entries.filter((_, i) => i !== index));
  }

  function addEntry() {
    onChange([...entries, emptyEntry()]);
  }

  return (
    <SectionCard
      title="Experience"
      description="The roles and projects a proposal can draw evidence from."
      action={
        <Button type="button" variant="secondary" size="sm" onClick={addEntry}>
          <Plus />
          Add
        </Button>
      }
    >
      {entries.length === 0 ? (
        <div className="rounded-ds-sm border border-dashed border-border px-4 py-8 text-center">
          <p className="type-small text-muted-foreground">
            No experience added yet.
          </p>
          <p className="type-caption mt-1 text-muted-foreground">
            Add a role or project so the AI has something real to draw from.
          </p>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={addEntry}
            className="mt-3"
          >
            <Plus />
            Add experience
          </Button>
        </div>
      ) : null}

      {entries.map((entry, index) => (
        <ExperienceEntryCard
          key={entry.id}
          entry={entry}
          index={index}
          errors={errors[index] ?? {}}
          onChange={(patch) => updateAt(index, patch)}
          onRemove={() => removeAt(index)}
        />
      ))}
    </SectionCard>
  );
}
