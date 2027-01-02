import type { ChartDatum } from "@/components/charts/chart-types";
import type { DateRange } from "@/lib/date-range";
import type { DailySale } from "../types";

const dayMonth = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

const SATURDAY = 6;

export default function dailyInRange(
  days: DailySale[],
  { from, to }: DateRange,
) {
  const [year, month] = from.split("-").map(Number);
  const isOneMonth = from.slice(0, 7) === to.slice(0, 7);
  const lastMonth = new Date(Date.UTC(year, month - 2, 1))
    .toISOString()
    .slice(0, 7);
  const totals = new Map(days.map(({ date, total }) => [date, total]));
  const picked = days.filter(({ date }) => date >= from && date <= to);

  const data = picked.map(({ date, total }): ChartDatum => {
    const previous = isOneMonth && totals.get(lastMonth + date.slice(7));
    return {
      label: isOneMonth
        ? String(Number(date.slice(8)))
        : dayMonth.format(new Date(date)),
      current: total,
      ...(previous && { previous }),
    };
  });
  const weekends = picked.flatMap(({ date }, index) =>
    isOneMonth && new Date(date).getUTCDay() === SATURDAY && data[index + 1]
      ? [{ from: data[index].label, to: data[index + 1].label }]
      : [],
  );
  return {
    data,
    weekends,
    isOneMonth,
    hasPrevious: data.some((day) => "previous" in day),
  };
}
