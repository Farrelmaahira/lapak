import { redirect } from "next/navigation";
import pages from "@/config/pages";
import getSession from "@/lib/auth/get-session";
import { prisma } from "@/lib/prisma";
import OnboardingForm from "./onboarding-form";

export default async function OnboardingGate() {
  const session = await getSession();
  if (!session) redirect("/login");
  const business = await prisma.business.findUnique({
    where: { userId: session.user.id },
    select: { id: true },
  });
  if (business) redirect(pages.home.href);
  return <OnboardingForm />;
}
