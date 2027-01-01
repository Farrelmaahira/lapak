import type { Metadata } from "next";
import Link from "next/link";
import PageTemplate from "@/components/templates/page-template";
import buttonVariants from "@/components/ui/button/button-variants";
import TaskList from "@/features/agent/components/task-list";
import getPendingTasks from "@/features/agent/server/agent.service";
import HomeDailySales from "@/features/home/components/home-daily-sales";
import HomeStats from "@/features/home/components/home-stats";
import SalesTable from "@/features/sales/components/sales-table";
import getSales from "@/features/sales/server/sales.service";
import getTax from "@/features/tax/server/tax.service";

export const metadata: Metadata = { title: "Beranda" };

export default async function HomePage() {
  const [sales, tax, tasks] = await Promise.all([getSales(), getTax(), getPendingTasks()]);
  return (
    <PageTemplate page="home">
      <HomeStats
        sales={sales.summary}
        taxDue={tax.pphFinal.amount + tax.pbjt.amount}
        taxPeriod={tax.pphFinal.period}
      />
      <h2 className="text-xl font-semibold">Perlu kamu putusin</h2>
      <TaskList tasks={tasks} />
      <HomeDailySales days={sales.days} />
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Transaksi terbaru</h2>
        <Link href="/sales" className={buttonVariants({ variant: "ghost", size: "sm" })}>
          Semua jualan
        </Link>
      </div>
      <SalesTable sales={sales.recent.slice(0, 3)} />
    </PageTemplate>
  );
}
