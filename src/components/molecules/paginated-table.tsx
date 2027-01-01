"use client";

import { useState } from "react";
import TablePagination from "@/components/molecules/table-pagination";
import Card from "@/components/ui/card/card";
import Table from "@/components/ui/table/table";
import TableBody from "@/components/ui/table/table-body";
import TableHeader from "@/components/ui/table/table-header";

const PAGE_SIZE = 5;

interface PaginatedTableProps {
  head: React.ReactNode;
  rows: React.ReactNode[];
}

export default function PaginatedTable({ head, rows }: PaginatedTableProps) {
  const [chosenPage, setChosenPage] = useState(0);
  const page = Math.min(
    chosenPage,
    Math.max(0, Math.ceil(rows.length / PAGE_SIZE) - 1),
  );
  return (
    <Card className="gap-2 py-2">
      <Table>
        <TableHeader>{head}</TableHeader>
        <TableBody>
          {rows.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE)}
        </TableBody>
      </Table>
      {rows.length > PAGE_SIZE && (
        <TablePagination
          page={page}
          pageSize={PAGE_SIZE}
          total={rows.length}
          onChange={setChosenPage}
        />
      )}
    </Card>
  );
}
