import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import PageTemplate from "@/components/templates/page-template";
import buttonVariants from "@/components/ui/button/button-variants";
import SalesSection from "@/features/sales/components/sales-section";
import SalesSkeleton from "@/features/sales/components/sales-skeleton";

export const metadata: Metadata = { title: "Jualan" };

export default function SalesPage() {
  return (
    <PageTemplate
      page="sales"
      action={
        <Link href="/sales/import" className={buttonVariants({ variant: "outline" })}>
          Impor CSV
        </Link>
      }
    >
      <Suspense fallback={<SalesSkeleton />}>
        <SalesSection />
      </Suspense>
    </PageTemplate>
  );
}
