import Image from "next/image";
import LogoMark from "@/components/atoms/logo-mark";
import type { Sale } from "@/features/sales/schema";
import formatRupiah from "@/lib/format";
import findMenuPhoto from "../data/find-menu-photo";

interface SaleItemProps {
  sale: Sale;
}

/** Satu transaksi di layar ponsel. Semua ukuran em supaya ikut lebar bingkainya. */
export default function SaleItem({ sale }: SaleItemProps) {
  const photo = findMenuPhoto(sale.items);
  return (
    <li
      data-slip
      className="flex items-center gap-[0.7em] rounded-[1.1em] bg-card p-[0.55em]"
    >
      {photo ? (
        <Image
          src={photo}
          alt=""
          width={120}
          height={120}
          className="size-[3em] shrink-0 rounded-[0.8em] object-cover"
        />
      ) : (
        <span className="grid size-[3em] shrink-0 place-items-center rounded-[0.8em] bg-muted">
          <LogoMark className="size-[1.4em]" />
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="line-clamp-2 leading-tight font-medium">
          {sale.items}
        </span>
        <span className="block text-[0.85em] text-muted-foreground">
          {sale.method}
        </span>
      </span>
      <span className="pr-[0.3em] font-medium whitespace-nowrap tabular-nums">
        {formatRupiah(sale.total)}
      </span>
    </li>
  );
}
