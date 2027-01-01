export interface DetailItem {
  label: string;
  value: string;
  strong?: boolean;
}

interface DetailListProps {
  items: DetailItem[];
}

export default function DetailList({ items }: DetailListProps) {
  return (
    <dl>
      {items.map(({ label, value, strong }) => (
        <div key={label} className="flex items-baseline justify-between gap-6 py-1.5">
          <dt className="text-muted-foreground">{label}</dt>
          <dd
            className={
              strong
                ? "text-lg font-semibold whitespace-nowrap tabular-nums"
                : "text-right whitespace-nowrap tabular-nums"
            }
          >
            {value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
