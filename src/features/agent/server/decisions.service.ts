import { io } from "next/cache";
import store from "@/lib/dummy-store";
import type { Decision } from "../types";

export default async function getDecisions(): Promise<Decision[]> {
  await io();
  return store.decisions;
}
