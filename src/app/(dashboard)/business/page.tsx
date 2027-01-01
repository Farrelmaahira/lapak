import type { Metadata } from "next";
import PageTemplate from "@/components/templates/page-template";
import BusinessForm from "@/features/business/components/business-form";
import getBusiness from "@/features/business/server/business.service";

export const metadata: Metadata = { title: "Usahaku" };

export default async function BusinessPage() {
  return (
    <PageTemplate page="business">
      <BusinessForm business={await getBusiness()} />
    </PageTemplate>
  );
}
