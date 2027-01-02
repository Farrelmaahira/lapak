import getTax from "../server/tax.service";
import TaxOverview from "./tax-overview";

export default async function TaxSection() {
  return <TaxOverview tax={await getTax()} />;
}
