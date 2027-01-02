import DetailList from "@/components/molecules/detail-list";
import PaginatedTable from "@/components/molecules/paginated-table";
import SectionCard from "@/components/molecules/section-card";
import TableCell from "@/components/ui/table/table-cell";
import TableHead from "@/components/ui/table/table-head";
import TableRow from "@/components/ui/table/table-row";
import formatRupiah from "@/lib/format";
import formatLongDate from "@/lib/format-long-date";
import sumBy from "@/lib/sum-by";
import type { ImportDraft } from "../types";

interface ImportSummaryProps {
  draft: ImportDraft;
}

export default function ImportSummary({ draft: { sales, total } }: ImportSummaryProps) {
  if (sales.length === 0) {
    return <p>Belum ada transaksi yang bisa disimpan. Cek kolomnya, atau betulkan filenya dulu.</p>;
  }
  const dates = sales.map(({ date }) => date).toSorted();
  return (
    <>
      <SectionCard
        title="Yang akan disimpan"
        description="Cocokkan totalnya dengan laporan di aplikasi kasirmu."
      >
        <DetailList
          items={[
            { label: "Transaksi", value: sales.length.toLocaleString("id-ID") },
            { label: "Dari", value: formatLongDate(dates[0]) },
            { label: "Sampai", value: formatLongDate(dates[dates.length - 1]) },
            { label: "Total", value: formatRupiah(total), strong: true },
          ]}
        />
      </SectionCard>
      <PaginatedTable
        head={
          <TableRow>
            <TableHead>Waktu</TableHead>
            <TableHead>Menu</TableHead>
            <TableHead>Bayar</TableHead>
            <TableHead className="text-right">Total</TableHead>
          </TableRow>
        }
        rows={sales.map(({ date, time, receipt, method, lines }) => (
          <TableRow key={`${date} ${receipt}`}>
            <TableCell>
              {formatLongDate(date)} {time?.replace(":", ".")}
            </TableCell>
            <TableCell>{lines.map(({ name, qty }) => `${qty} ${name}`).join(", ")}</TableCell>
            <TableCell>{method}</TableCell>
            <TableCell className="text-right tabular-nums">
              {formatRupiah(sumBy(lines, (line) => line.total))}
            </TableCell>
          </TableRow>
        ))}
      />
    </>
  );
}
