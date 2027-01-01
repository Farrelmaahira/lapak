import type { Metadata } from "next";
import PageTemplate from "@/components/templates/page-template";
import DecisionHistory from "@/features/agent/components/decision-history";
import getDecisions from "@/features/agent/server/decisions.service";

export const metadata: Metadata = { title: "Riwayat" };

export default async function HistoryPage() {
  return (
    <PageTemplate page="history">
      <DecisionHistory decisions={await getDecisions()} />
    </PageTemplate>
  );
}
