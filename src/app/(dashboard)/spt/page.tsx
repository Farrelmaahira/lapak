import type { Metadata } from "next";
import { Suspense } from "react";
import PageTemplate from "@/components/templates/page-template";
import Skeleton from "@/components/ui/skeleton/skeleton";
import SptDownload from "@/features/tax/components/spt-download";
import SptSection from "@/features/tax/components/spt-section";
import SptSkeleton from "@/features/tax/components/spt-skeleton";

export const metadata: Metadata = { title: "SPT" };

export default function SptPage() {
  return (
    <PageTemplate
      page="spt"
      action={
        <Suspense
          fallback={<Skeleton className="h-11 w-36 rounded-full bg-card" />}
        >
          <SptDownload />
        </Suspense>
      }
    >
      <Suspense fallback={<SptSkeleton />}>
        <SptSection />
      </Suspense>
    </PageTemplate>
  );
}
