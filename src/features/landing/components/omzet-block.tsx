import formatRupiah from "@/lib/format";

interface OmzetBlockProps {
  omzet: number;
}

export default function OmzetBlock({ omzet }: OmzetBlockProps) {
  return (
    <div className="rounded-[1.4em] bg-primary p-[1.1em] text-primary-foreground">
      <p>Omzet Desember</p>
      <p className="text-[2.1em] leading-tight font-semibold tracking-tight whitespace-nowrap tabular-nums">
        {formatRupiah(omzet)}
      </p>
    </div>
  );
}
