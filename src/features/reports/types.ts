import type { DetailItem } from "@/components/molecules/detail-list";
import type { SptMonth } from "@/features/tax/types";

export interface FinanceReport {
  title: string;
  items: DetailItem[];
  months: SptMonth[];
  note: string;
}
