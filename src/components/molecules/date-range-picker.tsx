"use client";

import { useState } from "react";
import type { DateRange as PickedRange } from "react-day-picker";
import { id } from "react-day-picker/locale/id";
import Icons from "@/components/icons";
import Button from "@/components/ui/button/button";
import Calendar from "@/components/ui/calendar/calendar";
import Popover from "@/components/ui/popover/popover";
import PopoverContent from "@/components/ui/popover/popover-content";
import PopoverTrigger from "@/components/ui/popover/popover-trigger";
import type { DateRange } from "@/lib/date-range";

const label = new Intl.DateTimeFormat("id-ID", {
  dateStyle: "medium",
  timeZone: "UTC",
});

const iso = new Intl.DateTimeFormat("sv-SE");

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
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState<PickedRange>();
  const [from, to, first, last] = [
    value.from,
    value.to,
    limit.from,
    limit.to,
  ].map((date) => new Date(`${date}T00:00`));

  const pick = (picked: PickedRange) => {
    setDraft(picked);
    if (!picked.from || !picked.to) return;
    onChange({ from: iso.format(picked.from), to: iso.format(picked.to) });
    setIsOpen(false);
  };

  return (
    <Popover
      open={isOpen}
      onOpenChange={(open) => {
        setDraft(undefined);
        setIsOpen(open);
      }}
    >
      <PopoverTrigger
        render={<Button variant="outline" className="h-11 max-sm:w-full" />}
      >
        <Icons.calendar />
        <span className="sr-only">Pilih tanggal, sekarang </span>
        {label.format(new Date(value.from))} -{" "}
        {label.format(new Date(value.to))}
      </PopoverTrigger>
      <PopoverContent align="end" sideOffset={8} className="w-auto">
        <Calendar
          mode="range"
          required
          resetOnSelect
          locale={id}
          selected={draft ?? { from, to }}
          onSelect={pick}
          defaultMonth={to}
          startMonth={first}
          endMonth={last}
          disabled={{ before: first, after: last }}
          showOutsideDays={false}
          className="p-0 [--cell-radius:9999px] [--cell-size:--spacing(10)]"
        />
        <p className="text-center text-muted-foreground" aria-live="polite">
          {draft ? "Sekarang pilih tanggal akhir" : "Pilih tanggal mulai"}
        </p>
      </PopoverContent>
    </Popover>
  );
}
