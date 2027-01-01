import type { Metadata } from "next";
import { Suspense } from "react";
import PageTemplate from "@/components/templates/page-template";
import BusinessFormSkeleton from "@/features/business/components/business-form-skeleton";
import BusinessSection from "@/features/business/components/business-section";

export const metadata: Metadata = { title: "Usahaku" };

export default function BusinessPage() {
  return (
    <PageTemplate page="business">
      <Suspense fallback={<BusinessFormSkeleton />}>
        <BusinessSection />
      </Suspense>
    </PageTemplate>
  );
}
