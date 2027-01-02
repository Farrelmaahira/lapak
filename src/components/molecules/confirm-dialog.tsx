"use client";

import { useState } from "react";
import Doodle, { type DoodleName } from "@/components/atoms/doodle";
import AlertDialog from "@/components/ui/alert-dialog/alert-dialog";
import AlertDialogAction from "@/components/ui/alert-dialog/alert-dialog-action";
import AlertDialogCancel from "@/components/ui/alert-dialog/alert-dialog-cancel";
import AlertDialogContent from "@/components/ui/alert-dialog/alert-dialog-content";
import AlertDialogDescription from "@/components/ui/alert-dialog/alert-dialog-description";
import AlertDialogTitle from "@/components/ui/alert-dialog/alert-dialog-title";
import AlertDialogTrigger from "@/components/ui/alert-dialog/alert-dialog-trigger";
import useOpenState from "@/hooks/use-open-state";

interface ConfirmDialogProps {
  trigger: React.ReactElement;
  illustration: DoodleName;
  title: string;
  description: string;
  confirmLabel: string;
  onConfirm: () => void;
  focusAfterConfirm?: React.RefObject<HTMLElement | null>;
}

export default function ConfirmDialog(props: ConfirmDialogProps) {
  const { trigger, illustration, title, description } = props;
  const [isOpen, setIsOpen] = useOpenState();
  const [isConfirmed, setIsConfirmed] = useState(false);
  const toggle = (nextOpen: boolean) => {
    setIsConfirmed(false);
    setIsOpen(nextOpen);
  };
  const confirm = () => {
    setIsConfirmed(true);
    setIsOpen(false);
    props.onConfirm();
  };
  return (
    <AlertDialog open={isOpen} onOpenChange={toggle}>
      <AlertDialogTrigger render={trigger} />
      <AlertDialogContent
        finalFocus={isConfirmed ? props.focusAfterConfirm : undefined}
        className="max-h-[calc(100svh-2rem)] w-[calc(100%-2rem)] justify-items-center gap-0 overflow-y-auto p-8 text-center data-[size=default]:max-w-md data-[size=default]:sm:max-w-md"
      >
        <Doodle name={illustration} className="size-32 sm:size-40" />
        <AlertDialogTitle className="mt-6 text-2xl leading-tight font-semibold tracking-tight text-balance">
          {title}
        </AlertDialogTitle>
        <AlertDialogDescription className="mt-2.5 text-base wrap-anywhere md:text-balance">
          {description}
        </AlertDialogDescription>
        <div className="mt-6 grid w-full grid-cols-2 gap-2">
          <AlertDialogCancel>Batal</AlertDialogCancel>
          <AlertDialogAction variant="destructive" onClick={confirm}>
            {props.confirmLabel}
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
