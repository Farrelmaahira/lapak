"use client";

import { DayPicker } from "react-day-picker";
import { id } from "react-day-picker/locale/id";
import cn from "@/lib/cn";
import CalendarChevron from "./calendar-chevron";
import CalendarDropdown from "./calendar-dropdown";
import CalendarDayButton from "./calendar-day-button";
import CalendarRoot from "./calendar-root";
import { type CalendarProps } from "./calendar-types";
import CalendarWeekNumber from "./calendar-week-number";
import getCalendarClassNames from "./get-calendar-class-names";

export default function Calendar({
  className,
  classNames,
  showOutsideDays = false,
  captionLayout = "label",
  buttonVariant = "ghost",
  locale = id,
  formatters,
  components,
  ...props
}: CalendarProps) {
  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(
        "group/calendar bg-background [--cell-radius:9999px] [--cell-size:min(--spacing(10),11.5vw)] in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent",
        String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`,
        String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`,
        className,
      )}
      captionLayout={captionLayout}
      locale={locale}
      formatters={{
        formatMonthDropdown: (date) =>
          date.toLocaleString(locale?.code, { month: "short" }),
        ...formatters,
      }}
      classNames={{
        ...getCalendarClassNames({
          buttonVariant,
          captionLayout,
          showWeekNumber: props.showWeekNumber,
        }),
        ...classNames,
      }}
      components={{
        Root: CalendarRoot,
        Chevron: CalendarChevron,
        Dropdown: CalendarDropdown,
        DayButton: ({ ...props }) => (
          <CalendarDayButton locale={locale} {...props} />
        ),
        WeekNumber: CalendarWeekNumber,
        ...components,
      }}
      {...props}
    />
  );
}
