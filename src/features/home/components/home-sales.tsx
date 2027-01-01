import Link from "next/link";
import buttonVariants from "@/components/ui/button/button-variants";
import SalesEmpty from "@/features/sales/components/sales-empty";
import SalesTable from "@/features/sales/components/sales-table";
import hasSales from "@/features/sales/domain/has-sales";
import type { SalesData } from "@/features/sales/types";
import HomeDailySales from "./home-daily-sales";

interface HomeSalesProps {
  sales: SalesData;
}

export default function HomeSales({ sales }: HomeSalesProps) {
  if (!hasSales(sales)) return <SalesEmpty />;
  return (
    <>
      <HomeDailySales days={sales.days} />
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Transaksi terbaru</h2>
        <Link href="/sales" className={buttonVariants({ variant: "ghost", size: "sm" })}>
          Semua jualan
        </Link>
      </div>
      <SalesTable sales={sales.recent.slice(0, 3)} />
    </>
  );
}
