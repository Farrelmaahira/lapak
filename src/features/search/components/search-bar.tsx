import getProducts from "@/features/products/server/products.service";
import SearchBox from "./search-box";

export default async function SearchBar() {
  const products = await getProducts();
  return <SearchBox products={products.map(({ id, name, price }) => ({ id, name, price }))} />;
}
