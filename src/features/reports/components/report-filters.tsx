import DateRangePicker from "@/components/molecules/date-range-picker";
import type { DateRange } from "@/lib/date-range";
import lastMonths from "@/lib/last-months";
import { PERIODS } from "../options";
import PeriodSelect from "./period-select";

interface ReportFiltersProps {
  range: DateRange;
  limit: DateRange;
  onChange: (range: DateRange) => void;
}

export default function ReportFilters({ range, limit, onChange }: ReportFiltersProps) {
  const period = PERIODS.find(({ value }) => {
    const { from, to } = lastMonths(value, limit.to);
    return from === range.from && to === range.to;
  });
  return (
    <div className="flex flex-wrap gap-3 max-sm:w-full">
      <PeriodSelect
        months={period?.value ?? null}
        onChange={(months) => onChange(lastMonths(months, limit.to))}
      />
      <DateRangePicker value={range} limit={limit} onChange={onChange} />
    </div>
  );
}
