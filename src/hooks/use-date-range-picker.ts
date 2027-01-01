import { useState } from "react";
import type { DateRange as PickedRange } from "react-day-picker";
import type { DateRange } from "@/lib/date-range";

const iso = new Intl.DateTimeFormat("sv-SE");

/** Rentang baru dikirim setelah tanggal awal dan akhirnya dipilih. */
export default function useDateRangePicker(onChange: (range: DateRange) => void) {
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState<PickedRange>();

  const pick = (picked: PickedRange) => {
    setDraft(picked);
    if (!picked.from || !picked.to) return;
    onChange({ from: iso.format(picked.from), to: iso.format(picked.to) });
    setIsOpen(false);
  };

  const toggle = (open: boolean) => {
    setDraft(undefined);
    setIsOpen(open);
  };

  return { isOpen, draft, pick, toggle };
}
