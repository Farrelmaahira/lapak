import type { Metadata } from "next";
import PageTemplate from "@/components/templates/page-template";
import TaxOverview from "@/features/tax/components/tax-overview";
import getTax from "@/features/tax/server/tax.service";

export const metadata: Metadata = { title: "Pajak" };

export default async function TaxPage() {
  return (
    <PageTemplate page="tax">
      <TaxOverview tax={await getTax()} />
    </PageTemplate>
  );
}
