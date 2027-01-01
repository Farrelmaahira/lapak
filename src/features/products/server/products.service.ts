import { io } from "next/cache";
import store from "@/lib/dummy-store";
import type { Product } from "../schema";

export default async function getProducts(): Promise<Product[]> {
  await io();
  return store.products;
}
