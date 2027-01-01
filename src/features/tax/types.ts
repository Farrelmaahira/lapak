import type { ChartDatum } from "@/components/charts/chart-types";
import type { TimelineLane } from "@/components/charts/timeline-lanes";
import type { DetailItem } from "@/components/molecules/detail-list";

export interface TaxBill {
  name: string;
  period: string;
  amount: number;
  due: string;
  reason: string;
  steps: DetailItem[];
}

export interface TaxData {
  pphFinal: TaxBill;
  pbjt: TaxBill;
  omzet: { year: number; current: number; previous: number };
  cumulative: ChartDatum[];
  deposits: TimelineLane[];
}

export interface SptCheck {
  label: string;
  detail: string;
  isComplete: boolean;
}

export interface SptMonth {
  month: string;
  omzet: number;
  pbjt: number;
  pphFinal: number;
}

export interface SptDraft {
  year: number;
  summary: DetailItem[];
  checks: SptCheck[];
  months: SptMonth[];
}
