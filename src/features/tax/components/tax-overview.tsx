import EmptyState from "@/components/molecules/empty-state";
import type { TaxData } from "../types";
import CumulativeOmzetChart from "./cumulative-omzet-chart";
import DepositTimeline from "./deposit-timeline";
import OmzetLimits from "./omzet-limits";
import TaxSummary from "./tax-summary";

interface TaxOverviewProps {
  tax: TaxData;
}

export default function TaxOverview({ tax }: TaxOverviewProps) {
  const { omzet, pphFinal, pbjt, cumulative } = tax;
  // Omzet tahun lalu ikut dicek: di awal Januari pajak Desember masih perlu disiapkan.
  if (omzet.current === 0 && omzet.previous === 0) {
    return (
      <EmptyState
        illustration="reading"
        title="Belum ada pajak"
        description="Hitungannya muncul setelah ada jualan."
      />
    );
  }
  return (
    <>
      <div className="grid gap-6 lg:grid-cols-2">
        <TaxSummary bill={pphFinal} />
        <TaxSummary bill={pbjt} />
      </div>
      <CumulativeOmzetChart data={cumulative} />
      <OmzetLimits omzet={omzet} />
      <DepositTimeline tax={tax} />
    </>
  );
}
