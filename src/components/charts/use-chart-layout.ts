import useIsMobile from "@/hooks/use-is-mobile";

const AXIS = { tickLine: false, axisLine: false, tickSize: 0 } as const;

const WIDE = {
  axisProps: { ...AXIS, tickMargin: 10, tick: { fontSize: 13 } },
  labelWidth: "auto",
} as const;

const NARROW = {
  axisProps: { ...AXIS, tickMargin: 6, tick: { fontSize: 11 } },
  labelWidth: 84,
} as const;

export default function useChartLayout() {
  return useIsMobile() ? NARROW : WIDE;
}
