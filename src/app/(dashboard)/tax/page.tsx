import type { Metadata } from "next";
import { Suspense } from "react";
import PageTemplate from "@/components/templates/page-template";
import TaxSection from "@/features/tax/components/tax-section";
import TaxSkeleton from "@/features/tax/components/tax-skeleton";

export const metadata: Metadata = { title: "Pajak" };

export default function TaxPage() {
  return (
    <PageTemplate page="tax">
      <Suspense fallback={<TaxSkeleton />}>
        <TaxSection />
      </Suspense>
    </PageTemplate>
  );
}
