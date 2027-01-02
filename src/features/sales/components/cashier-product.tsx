import StatusBadge from "@/components/atoms/status-badge";
import cn from "@/lib/cn";
import formatRupiah from "@/lib/format";

interface CashierProductProps {
  name: string;
  price: number;
  qty: number;
  isDisabled: boolean;
  onAdd: () => void;
}

export default function CashierProduct(props: CashierProductProps) {
  const { name, price, qty, isDisabled, onAdd } = props;
  return (
    <button
      type="button"
      disabled={isDisabled}
      onClick={onAdd}
      className={cn(
        "flex min-h-32 cursor-pointer flex-col items-start rounded-3xl bg-card p-4 text-left bevel ring-1 ring-border transition-colors outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring",
        qty > 0 && "ring-2 ring-primary",
      )}
    >
      <span className="font-medium wrap-anywhere">{name}</span>
      <span className="text-muted-foreground tabular-nums">{formatRupiah(price)}</span>
      {qty > 0 && (
        <StatusBadge tone="success" className="mt-auto tabular-nums">
          {qty} dipilih
        </StatusBadge>
      )}
    </button>
  );
}
