import EmptyState from "@/components/molecules/empty-state";

export default function SalesEmpty() {
  return (
    <EmptyState
      illustration="sitting"
      title="Belum ada jualan"
      description="Transaksi pertamamu akan muncul di sini."
    />
  );
}
