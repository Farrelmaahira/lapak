import StatusBadge from "@/components/atoms/status-badge";
import RowActions from "@/components/molecules/row-actions";
import PaginatedTable from "@/components/molecules/paginated-table";
import TableCell from "@/components/ui/table/table-cell";
import TableHead from "@/components/ui/table/table-head";
import TableRow from "@/components/ui/table/table-row";
import formatRupiah from "@/lib/format";
import type { Product } from "../schema";

interface ProductTableProps {
  products: Product[];
}

export default function ProductTable({ products }: ProductTableProps) {
  return (
    <PaginatedTable
      head={
        <TableRow>
          <TableHead>Dagangan</TableHead>
          <TableHead>PBJT</TableHead>
          <TableHead className="text-right">Harga</TableHead>
          <TableHead className="text-right">Omzet bulan ini</TableHead>
          <TableHead className="w-24">
            <span className="sr-only">Aksi</span>
          </TableHead>
        </TableRow>
      }
      rows={products.map((product) => (
        <TableRow key={product.id}>
          <TableCell className="font-medium">{product.name}</TableCell>
          <TableCell>
            <StatusBadge tone={product.isPbjt ? "success" : "neutral"}>
              {product.isPbjt ? "Kena" : "Tidak"}
            </StatusBadge>
          </TableCell>
          <TableCell className="text-right tabular-nums">
            {formatRupiah(product.price)}
          </TableCell>
          <TableCell className="text-right tabular-nums">
            {formatRupiah(product.revenue)}
          </TableCell>
          <TableCell>
            <RowActions name={product.name} href={`/products/${product.id}`} />
          </TableCell>
        </TableRow>
      ))}
    />
  );
}
