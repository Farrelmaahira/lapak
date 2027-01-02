import type { Metadata } from "next";
import { Suspense } from "react";
import PageTemplate from "@/components/templates/page-template";
import TaskListSkeleton from "@/features/agent/components/task-list-skeleton";
import TaskSection from "@/features/agent/components/task-section";
import HomeSalesSection from "@/features/home/components/home-sales-section";
import HomeSalesSkeleton from "@/features/home/components/home-sales-skeleton";
import HomeStatsSection from "@/features/home/components/home-stats-section";
import HomeStatsSkeleton from "@/features/home/components/home-stats-skeleton";

export const metadata: Metadata = { title: "Beranda" };

export default function HomePage() {
  return (
    <PageTemplate page="home">
      <Suspense fallback={<HomeStatsSkeleton />}>
        <HomeStatsSection />
      </Suspense>
      <h2 className="text-xl font-semibold">Perlu kamu putusin</h2>
      <Suspense fallback={<TaskListSkeleton />}>
        <TaskSection />
      </Suspense>
      <Suspense fallback={<HomeSalesSkeleton />}>
        <HomeSalesSection />
      </Suspense>
    </PageTemplate>
  );
}
