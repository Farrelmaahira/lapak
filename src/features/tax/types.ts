import type { ChartDatum } from "@/components/charts/chart-types";
import type { TimelineLane } from "@/components/charts/timeline-lanes";
import type { DetailItem } from "@/components/molecules/detail-list";
import type { Month } from "@/lib/months";

export interface TaxBill {
  name: string;
  period: string;
  amount: number;
  due?: string;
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
  month: Month;
  omzet: number;
  pbjt: number;
  pphFinal: number;
}

export interface MonthSales {
  month: Month;
  omzet: number;
  omzetPbjt: number;
}

export interface TaxMonth extends SptMonth, MonthSales {
  omzetBefore: number;
  taxable: number;
  pbjtRate: number;
  isPbjtFree: boolean;
  needsPbjtCheck: boolean;
}

export interface RuleSource {
  title: string;
  url: string;
}

export interface TaxRule {
  title: string;
  facts: string;
  sources: RuleSource[];
}

export interface SptDraft {
  year: number;
  summary: DetailItem[];
  checks: SptCheck[];
  months: SptMonth[];
}
