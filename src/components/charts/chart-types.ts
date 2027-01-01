export interface ChartSeries {
  key: string;
  label: string;
  color: string;
}

export type ChartDatum = { label: string } & Record<string, string | number>;
