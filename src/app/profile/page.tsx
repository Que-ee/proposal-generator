import { PageContainer } from "@/components/shared/page-container";
import { ProfileForm } from "@/components/profile/profile-form";
import { PageHeader } from "@/components/shared/page-header";

export default function ProfilePage() {
  return (
    <PageContainer>
      <PageHeader
        title="Freelancer profile"
        description="The verified information the AI draws on when it drafts for you. It only uses what you save here — it won't invent experience on your behalf."
      />
      <ProfileForm />
    </PageContainer>
  );
}
