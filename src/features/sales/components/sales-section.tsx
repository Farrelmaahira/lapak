import getSales from "../server/sales.service";
import SalesOverview from "./sales-overview";

export default async function SalesSection() {
  return <SalesOverview sales={await getSales()} />;
}
