import SectionCard from "@/components/molecules/section-card";
import WhyButton from "@/components/molecules/why-button";
import formatRupiah from "@/lib/format";
import type { TaxBill } from "../types";

interface TaxSummaryProps {
  bill: TaxBill;
}

export default function TaxSummary({ bill }: TaxSummaryProps) {
  const { name, period, amount, due, reason, steps } = bill;
  return (
    <SectionCard
      title={name}
      description={period}
      action={
        <WhyButton
          title={`Kenapa ${formatRupiah(amount)}?`}
          reason={reason}
          steps={steps}
        />
      }
    >
      <p className="text-4xl font-semibold tabular-nums">
        {formatRupiah(amount)}
      </p>
      <p className="mt-2 text-muted-foreground">
        {due
          ? `Siapkan sebelum ${due}`
          : "Cek tanggal setornya di Bapenda kotamu"}
      </p>
    </SectionCard>
  );
}
