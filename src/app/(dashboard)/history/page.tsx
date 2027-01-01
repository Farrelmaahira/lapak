import type { Metadata } from "next";
import { Suspense } from "react";
import PageTemplate from "@/components/templates/page-template";
import DecisionHistorySkeleton from "@/features/agent/components/decision-history-skeleton";
import DecisionSection from "@/features/agent/components/decision-section";

export const metadata: Metadata = { title: "Riwayat" };

export default function HistoryPage() {
  return (
    <PageTemplate page="history">
      <Suspense fallback={<DecisionHistorySkeleton />}>
        <DecisionSection />
      </Suspense>
    </PageTemplate>
  );
}
