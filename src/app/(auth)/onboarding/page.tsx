import type { Metadata } from "next";
import { Suspense } from "react";
import OnboardingGate from "@/features/onboarding/components/onboarding-gate";

export const metadata: Metadata = { title: "Data usaha" };

export default function OnboardingPage() {
  return (
    <Suspense>
      <OnboardingGate />
    </Suspense>
  );
}
