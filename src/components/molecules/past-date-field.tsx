"use client";

import Icons from "@/components/icons";
import Calendar from "@/components/ui/calendar/calendar";
import Field from "@/components/ui/field/field";
import FieldError from "@/components/ui/field/field-error";
import FieldLabel from "@/components/ui/field/field-label";
import inputVariants from "@/components/ui/input/input-variants";
import Popover from "@/components/ui/popover/popover";
import PopoverContent from "@/components/ui/popover/popover-content";
import PopoverTrigger from "@/components/ui/popover/popover-trigger";
import useDateField from "@/hooks/use-date-field";
import cn from "@/lib/cn";
import formatLongDate from "@/lib/format-long-date";
import today from "@/lib/today";

interface PastDateFieldProps {
  name: string;
  label: string;
  defaultValue?: string;
  errors?: string[];
}

export default function PastDateField(props: PastDateFieldProps) {
  const { name, label, defaultValue, errors } = props;
  const { value, isOpen, setIsOpen, pick } = useDateField(defaultValue);
  const messageId = `${name}-message`;
  const selected = value ? new Date(`${value}T00:00`) : undefined;
  const last = new Date(`${today()}T00:00`);
  return (
    <Field data-invalid={!!errors}>
      <FieldLabel id={`${name}-label`} htmlFor={name}>
        {label}
      </FieldLabel>
      <input type="hidden" name={name} value={value} />
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger
          id={name}
          data-slot="input"
          data-placeholder={value ? undefined : ""}
          aria-labelledby={`${name}-label ${name}-value`}
          aria-invalid={!!errors}
          aria-describedby={errors ? messageId : undefined}
          className={cn(
            inputVariants(),
            "flex h-11 items-center justify-between data-placeholder:text-muted-foreground",
          )}
        >
          <span id={`${name}-value`}>
            {value ? formatLongDate(value) : "Pilih tanggal"}
          </span>
          <Icons.calendar
            aria-hidden
            className="size-4 text-muted-foreground"
          />
        </PopoverTrigger>
        <PopoverContent
          align="start"
          sideOffset={8}
          className="w-auto"
          aria-label={label}
        >
          <Calendar
            mode="single"
            required
            captionLayout="dropdown"
            reverseYears
            selected={selected}
            onSelect={pick}
            defaultMonth={selected ?? last}
            startMonth={new Date(1900, 0)}
            endMonth={last}
            disabled={{ after: last }}
          />
        </PopoverContent>
      </Popover>
      {errors && <FieldError id={messageId}>{errors[0]}</FieldError>}
    </Field>
  );
}
