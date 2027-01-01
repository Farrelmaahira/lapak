import EmptyState from "@/components/molecules/empty-state";
import getProducts from "@/features/products/server/products.service";
import hasSales from "@/features/sales/domain/has-sales";
import getSales from "@/features/sales/server/sales.service";
import getTax from "@/features/tax/server/tax.service";
import ReportView from "./report-view";

export default async function ReportSection() {
  const [sales, products, tax] = await Promise.all([getSales(), getProducts(), getTax()]);
  if (!hasSales(sales)) {
    return (
      <EmptyState
        illustration="reading-side"
        title="Belum ada laporan"
        description="Grafiknya muncul setelah ada jualan."
      />
    );
  }
  return <ReportView data={{ sales, products, tax }} />;
}
