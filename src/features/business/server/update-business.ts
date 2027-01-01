import store from "@/lib/dummy-store";
import type { Business } from "../schema";

export default async function updateBusiness(input: Business): Promise<Business> {
  store.business = input;
  return store.business;
}
