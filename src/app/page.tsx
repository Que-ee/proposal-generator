import { PageContainer } from "@/components/shared/page-container";
import { GeneratorWorkspace } from "@/components/generator/generator-workspace";
import { PageHeader } from "@/components/shared/page-header";

export default function Home() {
  return (
    <PageContainer width="wide">
      <PageHeader
        title="Proposal generator"
        description="Paste a job post, see how it lines up with your saved profile, and generate a proposal grounded in your verified experience."
      />
      <GeneratorWorkspace />
    </PageContainer>
  );
}
