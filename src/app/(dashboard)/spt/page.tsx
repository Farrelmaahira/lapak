import type { Metadata } from "next";
import PageTemplate from "@/components/templates/page-template";
import DownloadSptButton from "@/features/tax/components/download-spt-button";
import SptOverview from "@/features/tax/components/spt-overview";
import getSptDraft from "@/features/tax/server/spt.service";

export const metadata: Metadata = { title: "SPT" };

export default async function SptPage() {
  const draft = await getSptDraft();
  return (
    <PageTemplate
      page="spt"
      action={draft.months.length > 0 && <DownloadSptButton draft={draft} />}
    >
      <SptOverview draft={draft} />
    </PageTemplate>
  );
}
