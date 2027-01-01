import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import Icons from "@/components/icons";
import PageTemplate from "@/components/templates/page-template";
import buttonVariants from "@/components/ui/button/button-variants";
import ProductListSkeleton from "@/features/products/components/product-list-skeleton";
import ProductSection from "@/features/products/components/product-section";

export const metadata: Metadata = { title: "Menu" };

export default function ProductsPage() {
  return (
    <PageTemplate
      page="products"
      action={
        <Link href="/products/new" className={buttonVariants()}>
          <Icons.add aria-hidden /> Tambah dagangan
        </Link>
      }
    >
      <Suspense fallback={<ProductListSkeleton />}>
        <ProductSection />
      </Suspense>
    </PageTemplate>
  );
}
