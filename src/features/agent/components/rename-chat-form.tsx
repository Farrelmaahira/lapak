"use client";

import { useId } from "react";
import Icons from "@/components/icons";
import Button from "@/components/ui/button/button";
import FieldError from "@/components/ui/field/field-error";
import Input from "@/components/ui/input/input";
import useRenameChat from "../hooks/use-rename-chat";
import { MAX_CHAT_TITLE } from "../schema";

interface RenameChatFormProps {
  id: string;
  title: string;
  onClose: () => void;
}

export default function RenameChatForm(props: RenameChatFormProps) {
  const { id, title, onClose } = props;
  const { errors, isPending, onSubmit } = useRenameChat(id, onClose);
  const errorId = useId();
  return (
    <form
      noValidate
      onSubmit={onSubmit}
      onKeyDown={(event) => event.key === "Escape" && onClose()}
      className="flex min-w-0 flex-1 flex-col gap-1"
    >
      <div className="flex items-center gap-1">
        <Input
          autoFocus
          name="title"
          aria-label="Nama obrolan"
          aria-invalid={!!errors.title}
          aria-describedby={errors.title && errorId}
          defaultValue={title}
          maxLength={MAX_CHAT_TITLE}
          autoComplete="off"
          enterKeyHint="done"
          className="mr-1 min-w-0 flex-1"
          onFocus={(event) => event.currentTarget.select()}
        />
        <Button
          type="submit"
          size="icon"
          aria-label="Simpan nama"
          disabled={isPending}
        >
          <Icons.check aria-hidden />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Batal ubah nama"
          onClick={onClose}
        >
          <Icons.close aria-hidden />
        </Button>
      </div>
      <FieldError id={errorId}>{errors.title?.[0]}</FieldError>
    </form>
  );
}
