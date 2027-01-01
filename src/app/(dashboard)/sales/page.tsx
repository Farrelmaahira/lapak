import type { Metadata } from "next";
import PageTemplate from "@/components/templates/page-template";
import SalesOverview from "@/features/sales/components/sales-overview";
import getSales from "@/features/sales/server/sales.service";

export const metadata: Metadata = { title: "Jualan" };

export default async function SalesPage() {
  return (
    <PageTemplate page="sales">
      <SalesOverview sales={await getSales()} />
    </PageTemplate>
  );
}
