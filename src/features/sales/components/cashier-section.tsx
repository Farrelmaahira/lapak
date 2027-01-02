import Link from "next/link";
import EmptyState from "@/components/molecules/empty-state";
import buttonVariants from "@/components/ui/button/button-variants";
import getProducts from "@/features/products/server/products.service";
import Cashier from "./cashier";

export default async function CashierSection() {
  const products = await getProducts();
  if (products.length === 0) {
    return (
      <EmptyState
        illustration="unboxing"
        title="Belum ada dagangan"
        description="Tambah satu dulu biar bisa dijual."
        action={
          <Link href="/products/new" className={buttonVariants()}>
            Tambah dagangan
          </Link>
        }
      />
    );
  }
  return <Cashier products={products} />;
}
