import EmptyState from "@/components/molecules/empty-state";
import type { Product } from "../schema";
import ProductTable from "./product-table";
import TopProductsChart from "./top-products-chart";

interface ProductListProps {
  products: Product[];
}

export default function ProductList({ products }: ProductListProps) {
  if (products.length === 0) {
    return (
      <EmptyState
        illustration="owner-selling"
        title="Belum ada dagangan"
        description="Tambah satu dulu biar bisa dijual."
      />
    );
  }
  return (
    <>
      <ProductTable products={products} />
      <TopProductsChart products={products} />
    </>
  );
}
