import type { Metadata } from "next";
import Link from "next/link";
import Icons from "@/components/icons";
import PageTemplate from "@/components/templates/page-template";
import buttonVariants from "@/components/ui/button/button-variants";
import ProductList from "@/features/products/components/product-list";
import getProducts from "@/features/products/server/products.service";

export const metadata: Metadata = { title: "Menu" };

export default async function ProductsPage() {
  return (
    <PageTemplate
      page="products"
      action={
        <Link href="/products/new" className={buttonVariants()}>
          <Icons.add aria-hidden /> Tambah dagangan
        </Link>
      }
    >
      <ProductList products={await getProducts()} />
    </PageTemplate>
  );
}
