"use client";

import EmptyState from "@/components/molecules/empty-state";
import Button from "@/components/ui/button/button";

interface DashboardErrorProps {
  retry: () => void;
}

export default function DashboardError({ retry }: DashboardErrorProps) {
  return (
    <div role="alert" className="px-4 pt-2 pb-6 md:px-6">
      <EmptyState
        illustration="shrugging"
        title="Halaman gagal dimuat"
        description="Tunggu sebentar, lalu coba lagi."
        action={<Button onClick={retry}>Coba lagi</Button>}
      />
    </div>
  );
}
