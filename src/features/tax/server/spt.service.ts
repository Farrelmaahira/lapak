import sptDraft from "@/dummy/spt-draft";
import type { SptDraft } from "../types";

export default async function getSptDraft(): Promise<SptDraft> {
  return sptDraft;
}
