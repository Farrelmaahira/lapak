import DetailList from "@/components/molecules/detail-list";
import EmptyState from "@/components/molecules/empty-state";
import SectionCard from "@/components/molecules/section-card";
import type { SptDraft } from "../types";
import SptChecklist from "./spt-checklist";
import SptMonthTable from "./spt-month-table";

interface SptOverviewProps {
  draft: SptDraft;
}

export default function SptOverview({ draft }: SptOverviewProps) {
  if (draft.months.length === 0) {
    return (
      <EmptyState
        illustration="sitting-reading"
        title="Belum ada draf SPT"
        description="Drafnya tersusun setelah ada jualan."
      />
    );
  }
  return (
    <>
      <div className="grid gap-6 xl:grid-cols-2">
        <SectionCard title={`SPT Tahunan ${draft.year}`} description="Belum dilaporkan">
          <DetailList items={draft.summary} />
        </SectionCard>
        <SptChecklist checks={draft.checks} />
      </div>
      <h2 className="text-xl font-semibold">Rincian per bulan</h2>
      <SptMonthTable months={draft.months} />
    </>
  );
}
