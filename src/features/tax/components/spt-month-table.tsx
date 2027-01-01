import PaginatedTable from "@/components/molecules/paginated-table";
import TableCell from "@/components/ui/table/table-cell";
import TableHead from "@/components/ui/table/table-head";
import TableRow from "@/components/ui/table/table-row";
import formatRupiah from "@/lib/format";
import type { SptMonth } from "../types";

interface SptMonthTableProps {
  months: SptMonth[];
}

export default function SptMonthTable({ months }: SptMonthTableProps) {
  return (
    <PaginatedTable
      head={
        <TableRow>
          <TableHead>Bulan</TableHead>
          <TableHead className="text-right">Omzet</TableHead>
          <TableHead className="text-right">PBJT</TableHead>
          <TableHead className="text-right">PPh Final</TableHead>
        </TableRow>
      }
      rows={months.map(({ month, omzet, pbjt, pphFinal }) => (
        <TableRow key={month} className="tabular-nums">
          <TableCell className="font-medium">{month}</TableCell>
          <TableCell className="text-right">{formatRupiah(omzet)}</TableCell>
          <TableCell className="text-right">{formatRupiah(pbjt)}</TableCell>
          <TableCell className="text-right">{formatRupiah(pphFinal)}</TableCell>
        </TableRow>
      ))}
    />
  );
}
