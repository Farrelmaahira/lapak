import type { Sale } from "@/features/sales/schema";
import OmzetBlock from "./omzet-block";
import SaleItem from "./sale-item";

interface ScreenRecordProps {
  sales: Sale[];
  omzet: number;
}

export default function ScreenRecord({ sales, omzet }: ScreenRecordProps) {
  return (
    <div className="grid grid-cols-1 gap-[0.9em] p-[1em]">
      <p className="text-[1.7em] leading-none font-semibold tracking-tight">
        Jualan
      </p>
      <OmzetBlock omzet={omzet} />
      <ul className="grid grid-cols-1 gap-[0.5em]">
        {sales.map((sale) => (
          <SaleItem key={sale.id} sale={sale} />
        ))}
      </ul>
    </div>
  );
}
