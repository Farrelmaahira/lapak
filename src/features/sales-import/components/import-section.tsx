import getProducts from "@/features/products/server/products.service";
import SalesImport from "./sales-import";

export default async function ImportSection() {
  const products = await getProducts();
  return <SalesImport productNames={products.map(({ name }) => name)} />;
}
