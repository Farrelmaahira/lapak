"use client";

import Icons from "@/components/icons";
import Collapsible from "@/components/ui/collapsible/collapsible";
import CollapsibleContent from "@/components/ui/collapsible/collapsible-content";
import CollapsibleTrigger from "@/components/ui/collapsible/collapsible-trigger";
import type { TaxBill } from "@/features/tax/types";
import formatRupiah from "@/lib/format";

interface ReasonBreakdownProps {
  bill: TaxBill;
}

export default function ReasonBreakdown({ bill }: ReasonBreakdownProps) {
  const { name, period, amount, steps } = bill;
  return (
    <Collapsible defaultOpen>
      <CollapsibleTrigger className="group/reason flex w-full items-center justify-between gap-4 rounded-2xl pb-3 text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50">
        <span>
          <span className="text-lg font-medium">
            {name} {period}
          </span>
          <span className="block text-[clamp(2.6rem,4.6vw,5.5rem)] leading-none font-semibold tracking-[-0.06em] whitespace-nowrap tabular-nums transition-transform duration-500 ease-out group-hover/reason:translate-x-2">
            {formatRupiah(amount)}
          </span>
        </span>
        <span className="sr-only">Buka atau tutup rincian</span>
        <Icons.chevronDown
          aria-hidden
          className="size-8 shrink-0 transition-transform duration-500 ease-out group-data-panel-open/reason:rotate-180 lg:size-12"
        />
      </CollapsibleTrigger>
      <CollapsibleContent className="h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-500 ease-out data-ending-style:h-0 data-starting-style:h-0 motion-reduce:transition-none">
        <div className="pt-4">
          <dl className="grid gap-2">
            {steps.map(({ label, value, strong }) => (
              <div
                key={label}
                data-reason-step
                className={`flex items-baseline justify-between gap-3 rounded-2xl px-4 py-3 lg:gap-6 lg:px-5 lg:text-lg ${strong ? "bg-primary text-primary-foreground" : "bg-background"}`}
              >
                <dt className={strong ? "font-semibold" : undefined}>
                  {label}
                </dt>
                <dd
                  className={`whitespace-nowrap tabular-nums ${strong ? "font-semibold" : ""}`}
                >
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
