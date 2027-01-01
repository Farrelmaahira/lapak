import TimelineLanes from "@/components/charts/timeline-lanes";
import SectionCard from "@/components/molecules/section-card";
import type { TaxData } from "../types";

interface DepositTimelineProps {
  tax: Pick<TaxData, "omzet" | "cumulative" | "deposits">;
  months?: number[];
}

export default function DepositTimeline({ tax, months = [] }: DepositTimelineProps) {
  return (
    <SectionCard title={`Setoran ${tax.omzet.year}`} description="Status setoran tiap bulan">
      <TimelineLanes
        columns={tax.cumulative.slice(...months).map(({ label }) => label)}
        lanes={tax.deposits.map((lane) => ({
          ...lane,
          cells: lane.cells.slice(...months),
        }))}
      />
    </SectionCard>
  );
}
