import {
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
} from "@tabler/icons-react";
import type { ChevronProps } from "react-day-picker";
import cn from "@/lib/cn";

const ICONS = {
  left: IconChevronLeft,
  right: IconChevronRight,
  up: IconChevronDown,
  down: IconChevronDown,
};

export default function CalendarChevron({
  className,
  orientation = "down",
  size,
}: ChevronProps) {
  const ChevronIcon = ICONS[orientation];
  return <ChevronIcon className={cn("size-4", className)} size={size} />;
}
