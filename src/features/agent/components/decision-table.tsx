import StatusBadge from "@/components/atoms/status-badge";
import PaginatedTable from "@/components/molecules/paginated-table";
import TableCell from "@/components/ui/table/table-cell";
import TableHead from "@/components/ui/table/table-head";
import TableRow from "@/components/ui/table/table-row";
import formatDate from "@/lib/format-date";
import decisionLabels from "../decision-labels";
import type { Decision } from "../types";

interface DecisionTableProps {
  decisions: Decision[];
}

export default function DecisionTable({ decisions }: DecisionTableProps) {
  return (
    <PaginatedTable
      head={
        <TableRow>
          <TableHead>Waktu</TableHead>
          <TableHead>Tugas</TableHead>
          <TableHead>Keputusan</TableHead>
          <TableHead>Oleh</TableHead>
          <TableHead>Catatan</TableHead>
        </TableRow>
      }
      rows={decisions.map(({ id, at, title, kind, by, note }) => (
        <TableRow key={id}>
          <TableCell>{formatDate(at)}</TableCell>
          <TableCell className="font-medium">{title}</TableCell>
          <TableCell>
            <StatusBadge tone={decisionLabels[kind].tone}>{decisionLabels[kind].label}</StatusBadge>
          </TableCell>
          <TableCell>{by}</TableCell>
          <TableCell className="text-muted-foreground">{note}</TableCell>
        </TableRow>
      ))}
    />
  );
}
