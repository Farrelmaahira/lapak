import type { Metadata } from "next";
import { Suspense } from "react";
import PageTemplate from "@/components/templates/page-template";
import ImportSection from "@/features/sales-import/components/import-section";
import ImportSkeleton from "@/features/sales-import/components/import-skeleton";

export const metadata: Metadata = { title: "Impor jualan" };

export default function SalesImportPage() {
  return (
    <PageTemplate title="Impor jualan" description="Pindahkan transaksi dari aplikasi kasir lain.">
      <Suspense fallback={<ImportSkeleton />}>
        <ImportSection />
      </Suspense>
    </PageTemplate>
  );
}
