"use client";

import Dialog from "@/components/ui/dialog/dialog";
import DialogContent from "@/components/ui/dialog/dialog-content";
import DialogHeader from "@/components/ui/dialog/dialog-header";
import DialogTitle from "@/components/ui/dialog/dialog-title";
import DialogDescription from "@/components/ui/dialog/dialog-description";

interface ModalProps {
  title: string;
  description: string;
  isOpen: boolean;
  onClose: () => void;
  children?: React.ReactNode;
}

export default function Modal({ title, description, isOpen, onClose, children }: ModalProps) {
  const onChange = (open: boolean) => {
    if (!open) {
      onClose();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <div>{children}</div>
      </DialogContent>
    </Dialog>
  );
}
