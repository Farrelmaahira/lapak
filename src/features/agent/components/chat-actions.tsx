"use client";

import Icons from "@/components/icons";
import ConfirmDialog from "@/components/molecules/confirm-dialog";
import Button from "@/components/ui/button/button";
import useDeleteChat from "../hooks/use-delete-chat";

interface ChatActionsProps {
  id: string;
  title: string;
  renameRef: React.RefObject<HTMLButtonElement | null>;
  onRename: () => void;
  focusAfterDelete?: React.RefObject<HTMLElement | null>;
}

export default function ChatActions(props: ChatActionsProps) {
  const { id, title, renameRef, onRename, focusAfterDelete } = props;
  const { remove, isPending } = useDeleteChat(id, title);
  return (
    <div className="flex shrink-0 gap-1">
      <Button
        ref={renameRef}
        variant="ghost"
        size="icon"
        aria-label={`Ubah nama obrolan ${title}`}
        onClick={onRename}
      >
        <Icons.edit aria-hidden />
      </Button>
      <ConfirmDialog
        trigger={
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Hapus obrolan ${title}`}
            disabled={isPending}
          >
            <Icons.trash aria-hidden />
          </Button>
        }
        illustration="zombieing"
        title="Hapus obrolan ini?"
        description={`"${title}" akan hilang dan tidak bisa dikembalikan. Keputusanmu di halaman Riwayat tetap ada.`}
        confirmLabel="Hapus"
        onConfirm={remove}
        focusAfterConfirm={focusAfterDelete}
      />
    </div>
  );
}
