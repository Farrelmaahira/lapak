import type { TaxBill } from "@/features/tax/types";
import formatRupiah from "@/lib/format";
import sumBy from "@/lib/sum-by";
import TaxBlock from "./tax-block";

interface ScreenApproveProps {
  bills: TaxBill[];
}

export default function ScreenApprove({ bills }: ScreenApproveProps) {
  const total = sumBy(bills, ({ amount }) => amount);
  return (
    <div className="grid grid-cols-1 gap-[0.9em] p-[1em]">
      <p className="text-[1.7em] leading-none font-semibold tracking-tight">
        Draf pajak
      </p>
      <div className="rounded-[1.4em] bg-card p-[1.1em]">
        <p className="inline-block rounded-full bg-muted px-[0.8em] py-[0.3em] text-[0.9em]">
          Belum disetujui
        </p>
        <p className="mt-[1em] text-muted-foreground">Total Desember</p>
        <p className="text-[2.2em] leading-tight font-semibold tracking-tight whitespace-nowrap tabular-nums">
          {formatRupiah(total)}
        </p>
        <div className="mt-[1em] grid gap-[0.5em]">
          {bills.map((bill) => (
            <TaxBlock
              key={bill.name}
              bill={bill}
              data-part
              className="gap-[1em] rounded-[0.9em] px-[0.9em] py-[0.7em]"
            />
          ))}
        </div>
      </div>
      <div data-decide className="rounded-[1.4em] bg-card p-[1.1em]">
        <p className="text-[1.15em] font-semibold">Menunggu persetujuanmu</p>
        <p className="mt-[0.2em] text-muted-foreground">
          Cek dulu, baru setujui.
        </p>
        <p className="mt-[0.9em] rounded-full bg-primary py-[0.8em] text-center font-medium text-primary-foreground">
          Setujui
        </p>
        <p className="mt-[0.5em] rounded-full bg-muted py-[0.8em] text-center font-medium">
          Ubah
        </p>
      </div>
    </div>
  );
}
