import type { Metadata } from "next";
import PageTemplate from "@/components/templates/page-template";
import CumulativeOmzetChart from "@/features/tax/components/cumulative-omzet-chart";
import DepositTimeline from "@/features/tax/components/deposit-timeline";
import OmzetLimits from "@/features/tax/components/omzet-limits";
import TaxSummary from "@/features/tax/components/tax-summary";
import getTax from "@/features/tax/server/tax.service";

export const metadata: Metadata = { title: "Pajak" };

export default async function TaxPage() {
  const tax = await getTax();
  return (
    <PageTemplate page="tax">
      <div className="grid gap-6 lg:grid-cols-2">
        <TaxSummary bill={tax.pphFinal} />
        <TaxSummary bill={tax.pbjt} />
      </div>
      <CumulativeOmzetChart data={tax.cumulative} />
      <OmzetLimits omzet={tax.omzet} />
      <DepositTimeline tax={tax} />
    </PageTemplate>
  );
}
