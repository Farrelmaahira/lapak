import type { Metadata } from "next";
import PageTemplate from "@/components/templates/page-template";
import MonthlySalesChart from "@/features/sales/components/monthly-sales-chart";
import PaymentMethodChart from "@/features/sales/components/payment-method-chart";
import SalesStats from "@/features/sales/components/sales-stats";
import SalesTable from "@/features/sales/components/sales-table";
import getSales from "@/features/sales/server/sales.service";

export const metadata: Metadata = { title: "Jualan" };

export default async function SalesPage() {
  const { year, summary, monthly, methods, recent } = await getSales();
  return (
    <PageTemplate page="sales">
      <SalesStats summary={summary} year={year} />
      <MonthlySalesChart year={year} data={monthly.slice(-6)} />
      <PaymentMethodChart data={methods} />
      <h2 className="text-xl font-semibold">Transaksi terbaru</h2>
      <SalesTable sales={recent} />
    </PageTemplate>
  );
}
