import Link from "next/link";
import EmptyState from "@/components/molecules/empty-state";
import Button from "@/components/ui/button/button";
import buttonVariants from "@/components/ui/button/button-variants";
import focusElement from "@/features/wizard/focus-element";
import type { ImportResult } from "../types";

interface ImportDoneProps {
  result: ImportResult;
  onRestart: () => void;
}

export default function ImportDone({ result: { saved, skipped }, onRestart }: ImportDoneProps) {
  const skippedText = `${skipped.toLocaleString("id-ID")} transaksi dilewati karena sudah pernah masuk.`;
  return (
    <div ref={focusElement} tabIndex={-1} className="outline-none">
      <EmptyState
        illustration={saved > 0 ? "dancing" : "sitting"}
        title={saved > 0 ? `${saved.toLocaleString("id-ID")} transaksi masuk` : "Tidak ada yang baru"}
        description={skipped > 0 ? skippedText : "Semuanya sudah ada di halaman Jualan."}
        action={
          <div className="flex flex-wrap justify-center gap-2">
            <Button variant="outline" onClick={onRestart}>
              Impor file lain
            </Button>
            <Link href="/sales" className={buttonVariants()}>
              Lihat jualan
            </Link>
          </div>
        }
      />
    </div>
  );
}
