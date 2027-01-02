import EmptyState from "@/components/molecules/empty-state";

export default function SalesEmpty() {
  return (
    <EmptyState
      illustration="sitting"
      title="Belum ada jualan"
      description="Catat lewat kasir, atau impor CSV dari POS lamamu."
    />
  );
}
