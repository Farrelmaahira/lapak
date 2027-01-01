import type { Metadata } from "next";
import { Suspense } from "react";
import PageTemplate from "@/components/templates/page-template";
import TaskListSkeleton from "@/features/agent/components/task-list-skeleton";
import TaskSection from "@/features/agent/components/task-section";
import HomeSales from "@/features/home/components/home-sales";
import HomeStats from "@/features/home/components/home-stats";
import getSales from "@/features/sales/server/sales.service";
import getTax from "@/features/tax/server/tax.service";

export const metadata: Metadata = { title: "Beranda" };

export default async function HomePage() {
  const [sales, tax] = await Promise.all([getSales(), getTax()]);
  return (
    <PageTemplate page="home">
      <HomeStats
        sales={sales.summary}
        taxDue={tax.pphFinal.amount + tax.pbjt.amount}
        taxPeriod={tax.pphFinal.period}
      />
      <h2 className="text-xl font-semibold">Perlu kamu putusin</h2>
      <Suspense fallback={<TaskListSkeleton />}>
        <TaskSection />
      </Suspense>
      <HomeSales sales={sales} />
    </PageTemplate>
  );
}
