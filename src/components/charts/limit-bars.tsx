import type { ChartSeries } from "./chart-types";

interface LimitReading extends ChartSeries {
  value: number;
  display: string;
}

interface LimitBarsProps {
  readings: LimitReading[];
  limit: number;
  limitLabel: string;
}

export default function LimitBars(props: LimitBarsProps) {
  const { readings, limit, limitLabel } = props;
  const longest = Math.max(limit, ...readings.map(({ value }) => value));
  const width = (value: number) => `${(value / longest) * 100}%`;
  return (
    <div>
      <ul className="flex flex-col gap-4">
        {readings.map(({ key, label, color, value, display }) => (
          <li key={key}>
            <p className="flex justify-between gap-3">
              {label}
              <b className="tabular-nums">{display}</b>
            </p>
            <div className="relative mt-2" aria-hidden>
              <div className="h-4 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full"
                  style={{ width: width(value), background: color }}
                />
              </div>
              <span
                className="absolute -inset-y-1 w-1 -translate-x-full rounded-full bg-foreground ring-2 ring-card"
                style={{ left: width(limit) }}
              />
            </div>
          </li>
        ))}
      </ul>
      <p
        className="mt-3 text-right text-sm text-muted-foreground"
        style={{ width: width(limit) }}
      >
        {limitLabel}
      </p>
    </div>
  );
}
