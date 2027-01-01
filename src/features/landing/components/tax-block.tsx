import type { TaxBill } from "@/features/tax/types";
import cn from "@/lib/cn";
import formatRupiah from "@/lib/format";
import taxTones from "../data/tax-tones";

interface TaxBlockProps extends React.ComponentProps<"div"> {
  bill: TaxBill;
}

export default function TaxBlock({ bill, className, ...props }: TaxBlockProps) {
  return (
    <div
      className={cn(
        "flex items-baseline justify-between gap-4 rounded-2xl px-4 py-2.5 font-medium",
        taxTones[bill.name],
        className,
      )}
      {...props}
    >
      <span>{bill.name}</span>
      <span className="whitespace-nowrap tabular-nums">
        {formatRupiah(bill.amount)}
      </span>
    </div>
  );
}
