"use client";

import IllustratedMessage from "@/components/molecules/illustrated-message";
import pages from "@/config/pages";
import TextLink from "@/features/auth/components/text-link";
import Wizard from "@/features/wizard/components/wizard";
import getSteps from "../get-steps";
import useOnboarding from "../hooks/use-onboarding";

export default function OnboardingForm() {
  const { isDone, isPending, message, save } = useOnboarding();
  if (isDone) {
    return (
      <IllustratedMessage
        heading="h1"
        illustration="owner-selling"
        title="Usahamu sudah terdaftar"
        description="Data usaha sudah tersimpan dan siap dipakai."
        action={<TextLink href={pages.home.href}>Ke dashboard</TextLink>}
      />
    );
  }
  return (
    <Wizard
      getSteps={getSteps}
      submitLabel="Simpan"
      message={message}
      isPending={isPending}
      onComplete={save}
    />
  );
}
