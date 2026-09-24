import { PageContainer } from "@/components/shared/page-container";
import { ProposalList } from "@/components/proposals/proposal-list";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function ProposalsPage() {
  return (
    <PageContainer>
      <PageHeader
        title="Proposals"
        description="Everything you've generated, newest first."
        action={
          <Button asChild variant="outline">
            <Link href="/">New proposal</Link>
          </Button>
        }
      />
      <ProposalList />
    </PageContainer>
  );
}
