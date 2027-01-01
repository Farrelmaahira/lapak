import type { Metadata } from "next";
import { Suspense } from "react";
import PageTemplate from "@/components/templates/page-template";
import ReportSkeleton from "@/features/reports/components/report-skeleton";
import ReportSection from "@/features/reports/components/report-section";

export const metadata: Metadata = { title: "Laporan" };

export default function ReportsPage() {
  return (
    <PageTemplate page="reports">
      <Suspense fallback={<ReportSkeleton />}>
        <ReportSection />
      </Suspense>
    </PageTemplate>
  );
}
