import type { Metadata } from "next";
import { Suspense } from "react";
import PageTemplate from "@/components/templates/page-template";
import SalesSection from "@/features/sales/components/sales-section";
import SalesSkeleton from "@/features/sales/components/sales-skeleton";

export const metadata: Metadata = { title: "Jualan" };

export default function SalesPage() {
  return (
    <PageTemplate page="sales">
      <Suspense fallback={<SalesSkeleton />}>
        <SalesSection />
      </Suspense>
    </PageTemplate>
  );
}
