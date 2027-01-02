"use client";

import type { ChangeEvent } from "react";
import type { DropdownProps } from "react-day-picker";
import Select from "@/components/ui/select/select";
import SelectContent from "@/components/ui/select/select-content";
import SelectItem from "@/components/ui/select/select-item";
import SelectTrigger from "@/components/ui/select/select-trigger";
import SelectValue from "@/components/ui/select/select-value";

export default function CalendarDropdown({
  options = [],
  value,
  onChange,
  disabled,
  "aria-label": label,
}: DropdownProps) {
  const change = (next: number | null) =>
    onChange?.({
      target: { value: String(next) },
    } as ChangeEvent<HTMLSelectElement>);
  return (
    <Select
      items={options}
      value={Number(value)}
      onValueChange={change}
      disabled={disabled}
    >
      <SelectTrigger size="sm" aria-label={label} className="relative text-sm">
        <SelectValue />
      </SelectTrigger>
      <SelectContent className="max-h-[min(--spacing(72),var(--available-height))]">
        {options.map((option) => (
          <SelectItem
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
