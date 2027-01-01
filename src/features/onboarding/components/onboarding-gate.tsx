import { redirect } from "next/navigation";
import IllustratedMessage from "@/components/molecules/illustrated-message";
import pages from "@/config/pages";
import TextLink from "@/features/auth/components/text-link";
import getSession from "@/lib/auth/get-session";
import { prisma } from "@/lib/prisma";
import OnboardingForm from "./onboarding-form";

interface OnboardingGateProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function OnboardingGate({ searchParams }: OnboardingGateProps) {
  const session = await getSession();
  if (!session) {
    if (!(await searchParams).error) redirect("/login");
    return (
      <IllustratedMessage
        heading="h1"
        illustration="shrugging"
        title="Link ini sudah tidak berlaku"
        description="Masuk dengan email dan password kamu, nanti link baru kami kirim."
        action={<TextLink href="/login">Masuk</TextLink>}
      />
    );
  }
  const business = await prisma.business.findUnique({
    where: { userId: session.user.id },
    select: { id: true },
  });
  if (business) redirect(pages.home.href);
  return <OnboardingForm />;
}
