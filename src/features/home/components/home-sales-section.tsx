import getSales from "@/features/sales/server/sales.service";
import HomeSales from "./home-sales";

export default async function HomeSalesSection() {
  return <HomeSales sales={await getSales()} />;
}
