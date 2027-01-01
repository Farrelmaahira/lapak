import TopProductsChart from "@/features/products/components/top-products-chart";
import type { Product } from "@/features/products/schema";
import DailySalesChart from "@/features/sales/components/daily-sales-chart";
import MonthlySalesChart from "@/features/sales/components/monthly-sales-chart";
import PaymentMethodChart from "@/features/sales/components/payment-method-chart";
import type { SalesData } from "@/features/sales/types";
import CumulativeOmzetChart from "@/features/tax/components/cumulative-omzet-chart";
import DepositTimeline from "@/features/tax/components/deposit-timeline";
import OmzetLimits from "@/features/tax/components/omzet-limits";
import type { TaxData } from "@/features/tax/types";
import type { DateRange } from "@/lib/date-range";

export interface ReportData {
  sales: SalesData;
  products: Product[];
  tax: TaxData;
}

interface ReportChartsProps extends ReportData {
  kind: string;
  range: DateRange;
}

export default function ReportCharts({ kind, range, sales, products, tax }: ReportChartsProps) {
  const isAll = kind === "all";
  const months = [Number(range.from.slice(5, 7)) - 1, Number(range.to.slice(5, 7))];
  const cumulativeStart = months[1] - months[0] === 1 ? 0 : months[0];
  return (
    <div className="flex flex-col gap-6">
      {(isAll || kind === "sales") && (
        <>
          <MonthlySalesChart year={sales.year} data={sales.monthly.slice(...months)} />
          <PaymentMethodChart data={sales.methods.slice(...months)} />
          <DailySalesChart days={sales.days} range={range} />
        </>
      )}
      {(isAll || kind === "products") && <TopProductsChart products={products} />}
      {(isAll || kind === "tax") && (
        <>
          <CumulativeOmzetChart data={tax.cumulative.slice(cumulativeStart, months[1])} />
          <OmzetLimits omzet={tax.omzet} />
          <DepositTimeline tax={tax} months={months} />
        </>
      )}
    </div>
  );
}
