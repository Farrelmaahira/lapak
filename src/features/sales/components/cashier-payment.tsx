import ChoiceField from "@/components/molecules/choice-field";
import Card from "@/components/ui/card/card";
import CardContent from "@/components/ui/card/card-content";
import LoadingButton from "@/components/ui/loading-button/loading-button";
import formatRupiah from "@/lib/format";
import { PAYMENT_METHODS } from "../schema";

interface CashierPaymentProps {
  total: number;
  errors?: string[];
  isPending: boolean;
}

/** Menempel di bawah layar, kecuali kalau layarnya pendek. */
export default function CashierPayment({ total, errors, isPending }: CashierPaymentProps) {
  return (
    <Card className="bottom-4 z-10 [@media(min-height:40rem)]:sticky">
      <CardContent className="flex flex-col gap-4">
        <ChoiceField name="method" label="Cara bayar" options={PAYMENT_METHODS} errors={errors} />
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <output className="text-2xl font-semibold tabular-nums">{formatRupiah(total)}</output>
            <p className="text-sm text-muted-foreground">Belum termasuk PBJT</p>
          </div>
          <LoadingButton type="submit" size="lg" loading={isPending} loadingLabel="Menyimpan">
            Simpan
          </LoadingButton>
        </div>
      </CardContent>
    </Card>
  );
}
