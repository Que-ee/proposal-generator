"use client";

import { SectionCard } from "@/components/shared/section-card";
import { TagInput } from "@/components/shared/tag-input";

export function SkillsSection({
  skills,
  onChange,
}: {
  skills: string[];
  onChange: (skills: string[]) => void;
}) {
  return (
    <SectionCard
      title="Skills"
      description="Only these are claimed as yours when a job asks for them."
    >
        <TagInput
          values={skills}
          onChange={onChange}
          placeholder="e.g. Product Design, Figma, Fintech"
          aria-label="Add a skill"
        />
    </SectionCard>
  );
}
