import { io } from "next/cache";
import store from "@/lib/dummy-store";
import type { Business } from "../schema";

export default async function getBusiness(): Promise<Business> {
  await io();
  return store.business;
}
