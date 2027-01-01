import type * as React from "react";
import type { DayPickerProps } from "react-day-picker";
import type Button from "@/components/ui/button/button";

export type CalendarProps = DayPickerProps & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"];
};
