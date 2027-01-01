import type { Metadata } from "next";
import DetailList from "@/components/molecules/detail-list";
import SectionCard from "@/components/molecules/section-card";
import PageTemplate from "@/components/templates/page-template";
import DownloadSptButton from "@/features/tax/components/download-spt-button";
import SptChecklist from "@/features/tax/components/spt-checklist";
import SptMonthTable from "@/features/tax/components/spt-month-table";
import getSptDraft from "@/features/tax/server/spt.service";

export const metadata: Metadata = { title: "SPT" };

export default async function SptPage() {
  const draft = await getSptDraft();
  return (
    <PageTemplate page="spt" action={<DownloadSptButton draft={draft} />}>
      <div className="grid gap-6 xl:grid-cols-2">
        <SectionCard title={`SPT Tahunan ${draft.year}`} description="Belum dilaporkan">
          <DetailList items={draft.summary} />
        </SectionCard>
        <SptChecklist checks={draft.checks} />
      </div>
      <h2 className="text-xl font-semibold">Rincian per bulan</h2>
      <SptMonthTable months={draft.months} />
    </PageTemplate>
  );
}
