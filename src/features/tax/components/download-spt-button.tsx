"use client";

import Icons from "@/components/icons";
import Button from "@/components/ui/button/button";
import downloadCsv from "@/lib/download-csv";
import type { SptDraft } from "../types";

interface DownloadSptButtonProps {
  draft: SptDraft;
}

export default function DownloadSptButton({ draft }: DownloadSptButtonProps) {
  const download = () =>
    downloadCsv(`draf-spt-${draft.year}.csv`, [
      ...draft.summary.map(({ label, value }) => [label, value]),
      [],
      ["Bulan", "Omzet", "PBJT", "PPh Final"],
      ...draft.months.map(({ month, omzet, pbjt, pphFinal }) => [
        month,
        omzet,
        pbjt,
        pphFinal,
      ]),
    ]);
  return (
    <Button onClick={download}>
      <Icons.download aria-hidden /> Unduh draf
    </Button>
  );
}
