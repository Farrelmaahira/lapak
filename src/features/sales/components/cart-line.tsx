import Icons from "@/components/icons";
import Button from "@/components/ui/button/button";
import formatRupiah from "@/lib/format";

interface CartLineProps {
  name: string;
  price: number;
  qty: number;
  isDisabled: boolean;
  onChange: (change: number) => void;
}

export default function CartLine({ name, price, qty, isDisabled, onChange }: CartLineProps) {
  return (
    <li className="flex items-center gap-3">
      <div className="min-w-0 flex-1">
        <p className="font-medium wrap-anywhere">{name}</p>
        <p className="text-muted-foreground tabular-nums">{formatRupiah(price * qty)}</p>
      </div>
      <Button
        variant="secondary"
        size="icon-lg"
        aria-label={`Kurangi ${name}`}
        disabled={isDisabled}
        onClick={() => onChange(-1)}
      >
        <Icons.remove aria-hidden />
      </Button>
      <span className="min-w-6 text-center font-medium tabular-nums">{qty}</span>
      <Button
        variant="secondary"
        size="icon-lg"
        aria-label={`Tambah ${name}`}
        disabled={isDisabled}
        onClick={() => onChange(1)}
      >
        <Icons.add aria-hidden />
      </Button>
    </li>
  );
}
