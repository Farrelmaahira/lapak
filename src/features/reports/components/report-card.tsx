"use client";

import Icons from "@/components/icons";
import DetailList from "@/components/molecules/detail-list";
import SectionCard from "@/components/molecules/section-card";
import Button from "@/components/ui/button/button";
import downloadReport from "../download-report";
import type { FinanceReport } from "../types";

interface ReportCardProps {
  report: FinanceReport;
}

export default function ReportCard({ report }: ReportCardProps) {
  return (
    <SectionCard title={report.title} description={report.note}>
      <DetailList items={report.items} />
      <Button
        variant="outline"
        size="sm"
        className="mt-4 self-start"
        onClick={() => downloadReport(report)}
      >
        <Icons.download aria-hidden /> Unduh laporan
      </Button>
    </SectionCard>
  );
}
