import type { Metadata } from "next";
import PageTemplate from "@/components/templates/page-template";
import getProducts from "@/features/products/server/products.service";
import ReportView from "@/features/reports/components/report-view";
import getSales from "@/features/sales/server/sales.service";
import getTax from "@/features/tax/server/tax.service";

export const metadata: Metadata = { title: "Laporan" };

export default async function ReportsPage() {
  const [sales, products, tax] = await Promise.all([getSales(), getProducts(), getTax()]);
  return (
    <PageTemplate page="reports">
      <ReportView data={{ sales, products, tax }} />
    </PageTemplate>
  );
}
