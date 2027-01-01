import hasSales from "../domain/has-sales";
import type { SalesData } from "../types";
import MonthlySalesChart from "./monthly-sales-chart";
import PaymentMethodChart from "./payment-method-chart";
import SalesEmpty from "./sales-empty";
import SalesStats from "./sales-stats";
import SalesTable from "./sales-table";

interface SalesOverviewProps {
  sales: SalesData;
}

export default function SalesOverview({ sales }: SalesOverviewProps) {
  const { year, summary, monthly, methods, recent } = sales;
  if (!hasSales(sales)) return <SalesEmpty />;
  return (
    <>
      <SalesStats summary={summary} year={year} />
      <MonthlySalesChart year={year} data={monthly.slice(-6)} />
      <PaymentMethodChart data={methods} />
      <h2 className="text-xl font-semibold">Transaksi terbaru</h2>
      <SalesTable sales={recent} />
    </>
  );
}
