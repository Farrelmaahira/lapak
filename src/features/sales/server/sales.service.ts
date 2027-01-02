import { io } from "next/cache";
import store from "@/lib/dummy-store";
import type { SalesData } from "../types";
import buildSales from "./build-sales";

export default async function getSales(): Promise<SalesData> {
  await io();
  return buildSales(store.sales);
}
