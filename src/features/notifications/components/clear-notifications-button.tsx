"use client";

import Icons from "@/components/icons";
import ConfirmDialog from "@/components/molecules/confirm-dialog";
import Button from "@/components/ui/button/button";
import useNotifications from "../hooks/use-notifications";

export default function ClearNotificationsButton() {
  const { items, clear } = useNotifications();
  return (
    <ConfirmDialog
      trigger={
        <Button
          variant="outline"
          disabled={items.length === 0}
          focusableWhenDisabled
          className="data-disabled:opacity-50"
        >
          <Icons.trash aria-hidden /> Hapus semua
        </Button>
      }
      illustration="zombieing"
      title="Hapus semua notifikasi?"
      description="Kabarnya hilang dan tidak bisa dikembalikan. Data usahamu dan Riwayat tetap ada."
      confirmLabel="Hapus"
      onConfirm={clear}
    />
  );
}
