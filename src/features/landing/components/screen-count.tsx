import type { TaxBill } from "@/features/tax/types";
import formatRupiah from "@/lib/format";
import taxTones from "../data/tax-tones";
import OmzetBlock from "./omzet-block";

interface ScreenCountProps {
  omzet: number;
  bills: TaxBill[];
}

export default function ScreenCount({ omzet, bills }: ScreenCountProps) {
  return (
    <div className="grid grid-cols-1 gap-[0.9em] p-[1em]">
      <p className="text-[1.7em] leading-none font-semibold tracking-tight">
        Pajak
      </p>
      <OmzetBlock omzet={omzet} />
      {bills.map(({ name, amount, steps }) => (
        <div
          key={name}
          data-bill
          className={`rounded-[1.4em] p-[0.5em] ${taxTones[name]}`}
        >
          <div className="p-[0.6em]">
            <p className="font-medium">{name}</p>
            <p className="text-[1.9em] leading-tight font-semibold tracking-tight tabular-nums">
              {formatRupiah(amount)}
            </p>
          </div>
          {/* Dua langkah terakhir sebelum hasil: dasar hitungan dan tarifnya. */}
          <dl
            data-bill-steps
            className="rounded-[1em] bg-card p-[0.8em] text-card-foreground"
          >
            {steps.slice(-3, -1).map(({ label, value }) => (
              <div
                key={label}
                className="flex justify-between gap-[1em] py-[0.2em]"
              >
                <dt className="truncate">{label}</dt>
                <dd className="font-medium whitespace-nowrap tabular-nums">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
