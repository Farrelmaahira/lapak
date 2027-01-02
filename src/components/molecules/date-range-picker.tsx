"use client";

import Icons from "@/components/icons";
import Button from "@/components/ui/button/button";
import Calendar from "@/components/ui/calendar/calendar";
import Popover from "@/components/ui/popover/popover";
import PopoverContent from "@/components/ui/popover/popover-content";
import PopoverTrigger from "@/components/ui/popover/popover-trigger";
import useDateRangePicker from "@/hooks/use-date-range-picker";
import type { DateRange } from "@/lib/date-range";

const label = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeZone: "UTC",
});

interface DateRangePickerProps {
  value: DateRange;
  limit: DateRange;
  onChange: (range: DateRange) => void;
}

export default function DateRangePicker({
  value,
  limit,
  onChange,
}: DateRangePickerProps) {
  const { isOpen, draft, pick, toggle } = useDateRangePicker(onChange);
  const [from, to, first, last] = [
    value.from,
    value.to,
    limit.from,
    limit.to,
  ].map((date) => new Date(`${date}T00:00`));

  return (
    <Popover open={isOpen} onOpenChange={toggle}>
      <PopoverTrigger
        render={<Button variant="outline" className="h-11 max-sm:w-full" />}
      >
        <Icons.calendar />
        <span className="sr-only">Pilih tanggal, sekarang </span>
        {label.format(new Date(value.from))} -{" "}
        {label.format(new Date(value.to))}
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={8}
        className="w-auto"
        aria-label="Pilih tanggal"
      >
        <Calendar
          mode="range"
          required
          resetOnSelect
          selected={draft ?? { from, to }}
          onSelect={pick}
          defaultMonth={to}
          startMonth={first}
          endMonth={last}
          disabled={{ before: first, after: last }}
        />
        <p className="text-center text-muted-foreground" aria-live="polite">
          {draft ? "Sekarang pilih tanggal akhir" : "Pilih tanggal mulai"}
        </p>
      </PopoverContent>
    </Popover>
  );
}
