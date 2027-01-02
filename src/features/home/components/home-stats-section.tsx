import getSales from "@/features/sales/server/sales.service";
import getTax from "@/features/tax/server/tax.service";
import HomeStats from "./home-stats";

export default async function HomeStatsSection() {
  const [{ summary }, { pphFinal, pbjt }] = await Promise.all([
    getSales(),
    getTax(),
  ]);
  return (
    <HomeStats
      sales={summary}
      taxDue={pphFinal.amount + pbjt.amount}
      taxPeriod={pphFinal.period}
    />
  );
}
