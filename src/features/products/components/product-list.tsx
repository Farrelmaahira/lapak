import type { Product } from "../schema";
import ProductEmpty from "./product-empty";
import ProductTable from "./product-table";
import TopProductsChart from "./top-products-chart";

interface ProductListProps {
  products: Product[];
}

export default function ProductList({ products }: ProductListProps) {
  if (products.length === 0) return <ProductEmpty />;
  return (
    <>
      <ProductTable products={products} />
      <TopProductsChart products={products} />
    </>
  );
}
