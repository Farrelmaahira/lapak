import type { Metadata } from "next";
import { Suspense } from "react";
import PageTemplate from "@/components/templates/page-template";
import CashierSection from "@/features/sales/components/cashier-section";
import CashierSkeleton from "@/features/sales/components/cashier-skeleton";

export const metadata: Metadata = { title: "Kasir" };

export default function CashierPage() {
  return (
    <PageTemplate page="cashier">
      <Suspense fallback={<CashierSkeleton />}>
        <CashierSection />
      </Suspense>
    </PageTemplate>
  );
}
