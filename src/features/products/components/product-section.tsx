import getProducts from "../server/products.service";
import ProductList from "./product-list";

export default async function ProductSection() {
  return <ProductList products={await getProducts()} />;
}
