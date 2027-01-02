import PaginatedTable from "@/components/molecules/paginated-table";
import SectionCard from "@/components/molecules/section-card";
import TableCell from "@/components/ui/table/table-cell";
import TableHead from "@/components/ui/table/table-head";
import TableRow from "@/components/ui/table/table-row";
import type { RowError } from "../types";

interface ImportErrorsProps {
  errors: RowError[];
}

export default function ImportErrors({ errors }: ImportErrorsProps) {
  return (
    <SectionCard
      title={`${errors.length.toLocaleString("id-ID")} baris bermasalah`}
      description="Transaksi yang memuat baris ini tidak ikut disimpan. Betulkan di file lalu impor lagi, yang sudah masuk tidak akan dobel."
    >
      <PaginatedTable
        head={
          <TableRow>
            <TableHead>Baris</TableHead>
            <TableHead>Masalah</TableHead>
          </TableRow>
        }
        rows={errors.map(({ row, message }) => (
          <TableRow key={row}>
            <TableCell className="tabular-nums">{row}</TableCell>
            <TableCell className="whitespace-normal wrap-anywhere">{message}</TableCell>
          </TableRow>
        ))}
      />
    </SectionCard>
  );
}
