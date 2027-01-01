import Select from "@/components/ui/select/select";
import SelectContent from "@/components/ui/select/select-content";
import SelectItem from "@/components/ui/select/select-item";
import SelectTrigger from "@/components/ui/select/select-trigger";
import SelectValue from "@/components/ui/select/select-value";
import { PERIODS } from "../options";

interface PeriodSelectProps {
  months: number | null;
  onChange: (months: number) => void;
}

export default function PeriodSelect({ months, onChange }: PeriodSelectProps) {
  return (
    <Select items={PERIODS} value={months} onValueChange={(value) => value && onChange(value)}>
      <SelectTrigger aria-label="Periode" className="w-48 max-sm:w-full">
        <SelectValue placeholder="Tanggal pilihan" />
      </SelectTrigger>
      <SelectContent>
        {PERIODS.map(({ value, label }) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
