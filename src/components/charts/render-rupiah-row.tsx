import formatRupiah from "@/lib/format";

export default function renderRupiahRow(value: unknown, name: unknown) {
  return (
    <div className="flex w-full justify-between gap-6">
      <span className="text-muted-foreground">{String(name)}</span>
      <b className="tabular-nums">{formatRupiah(Number(value))}</b>
    </div>
  );
}
