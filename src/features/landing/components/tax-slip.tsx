import DetailList from "@/components/molecules/detail-list";
import type { TaxBill } from "@/features/tax/types";
import cn from "@/lib/cn";
import formatRupiah from "@/lib/format";
import taxTones from "../data/tax-tones";
import PaperSlip from "./paper-slip";

interface TaxSlipProps {
  bill: TaxBill;
  className?: string;
}

/** Lembar draf pajak: dasar hitungan, tarif, lalu hasilnya. */
export default function TaxSlip({ bill, className }: TaxSlipProps) {
  const { name, period, amount, steps } = bill;
  return (
    <PaperSlip className={className}>
      <p className="flex items-center justify-between gap-3">
        <span
          className={cn("rounded-full px-3 py-1 font-semibold", taxTones[name])}
        >
          {name}
        </span>
        <span className="text-sm text-muted-foreground">Draf</span>
      </p>
      <p className="mt-4 text-sm text-muted-foreground">{period}</p>
      <p className="text-3xl leading-tight font-semibold tracking-tight whitespace-nowrap tabular-nums">
        {formatRupiah(amount)}
      </p>
      <div className="mt-3 text-sm">
        <DetailList items={steps.slice(-3, -1)} />
      </div>
    </PaperSlip>
  );
}
