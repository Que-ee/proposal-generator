import { PageContainer } from "@/components/shared/page-container";
import { ProposalDetail } from "@/components/proposals/proposal-detail";

export default async function ProposalDetailPage(
  props: PageProps<"/proposals/[id]">
) {
  const { id } = await props.params;

  return (
    <PageContainer>
      <ProposalDetail id={id} />
    </PageContainer>
  );
}
