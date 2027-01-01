import EmptyState from "@/components/molecules/empty-state";

export default function ProductEmpty() {
  return (
    <EmptyState
      illustration="unboxing"
      title="Belum ada dagangan"
      description="Tambah satu dulu biar bisa dijual."
    />
  );
}
