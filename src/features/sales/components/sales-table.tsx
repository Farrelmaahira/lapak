import StatusBadge from "@/components/atoms/status-badge";
import PaginatedTable from "@/components/molecules/paginated-table";
import TableCell from "@/components/ui/table/table-cell";
import TableHead from "@/components/ui/table/table-head";
import TableRow from "@/components/ui/table/table-row";
import formatRupiah from "@/lib/format";
import formatDate from "@/lib/format-date";
import formatLongDate from "@/lib/format-long-date";
import type { Sale } from "../schema";

interface SalesTableProps {
  sales: Sale[];
}

export default function SalesTable({ sales }: SalesTableProps) {
  return (
    <PaginatedTable
      head={
        <TableRow>
          <TableHead>Waktu</TableHead>
          <TableHead>Barang</TableHead>
          <TableHead>Bayar</TableHead>
          <TableHead>PBJT</TableHead>
          <TableHead className="text-right">Total</TableHead>
        </TableRow>
      }
      rows={sales.map(({ id, time, items, method, total, isPbjt, isDuplicate, isDateOnly }) => (
        <TableRow key={id}>
          <TableCell>{isDateOnly ? formatLongDate(time.slice(0, 10)) : formatDate(time)}</TableCell>
          <TableCell className="font-medium">
            {isDuplicate && (
              <StatusBadge tone="warning" className="mr-3">
                Dobel, tidak dihitung
              </StatusBadge>
            )}
            {items}
          </TableCell>
          <TableCell>{method}</TableCell>
          <TableCell>
            <StatusBadge tone={isPbjt ? "success" : "neutral"}>
              {isPbjt ? "Kena" : "Tidak"}
            </StatusBadge>
          </TableCell>
          <TableCell className="text-right tabular-nums">{formatRupiah(total)}</TableCell>
        </TableRow>
      ))}
    />
  );
}
