import getProducts from "@/features/products/server/products.service";
import getSales from "@/features/sales/server/sales.service";
import getTax from "@/features/tax/server/tax.service";
import ReportView from "./report-view";

export default async function ReportSection() {
  const [sales, products, tax] = await Promise.all([getSales(), getProducts(), getTax()]);
  return <ReportView data={{ sales, products, tax }} />;
}
