import Icons from "@/components/icons";
import Button from "@/components/ui/button/button";

interface TablePaginationProps {
  page: number;
  pageSize: number;
  total: number;
  onChange: (page: number) => void;
}

export default function TablePagination({
  page,
  pageSize,
  total,
  onChange,
}: TablePaginationProps) {
  const first = page * pageSize + 1;
  const last = Math.min(total, first + pageSize - 1);
  return (
    <nav
      aria-label="Halaman tabel"
      className="flex items-center justify-between gap-3 px-6 pb-2"
    >
      <p
        className="text-sm text-muted-foreground tabular-nums"
        aria-live="polite"
      >
        {first === last ? first : `${first}-${last}`} dari {total}
      </p>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="icon"
          aria-label="Halaman sebelumnya"
          focusableWhenDisabled
          className="data-disabled:opacity-50"
          disabled={page === 0}
          onClick={() => onChange(page - 1)}
        >
          <Icons.chevronLeft />
        </Button>
        <Button
          variant="outline"
          size="icon"
          aria-label="Halaman berikutnya"
          focusableWhenDisabled
          className="data-disabled:opacity-50"
          disabled={last === total}
          onClick={() => onChange(page + 1)}
        >
          <Icons.chevronRight />
        </Button>
      </div>
    </nav>
  );
}
