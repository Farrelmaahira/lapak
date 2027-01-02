import type { FileUIPart } from "ai";
import { useId } from "react";
import Icons from "@/components/icons";
import FilePicker from "@/components/molecules/file-picker";
import AttachmentGroup from "@/components/ui/attachment/attachment-group";
import Button from "@/components/ui/button/button";
import FieldError from "@/components/ui/field/field-error";
import Textarea from "@/components/ui/textarea/textarea";
import useChatForm from "../hooks/use-chat-form";
import { MAX_ATTACHMENTS, MAX_QUESTION_LENGTH } from "../schema";
import ChatAttachment from "./chat-attachment";

interface ChatInputProps {
  isBusy: boolean;
  onSend: (text: string, files: FileUIPart[]) => void;
  onStop: () => void;
}

export default function ChatInput(props: ChatInputProps) {
  const { isBusy, onSend, onStop } = props;
  const { attachments, submit, submitOnEnter } = useChatForm(isBusy, onSend);
  const hintId = useId();
  const { files, error, isReading, add, remove } = attachments;
  return (
    <form onSubmit={submit} className="flex flex-col gap-1.5">
      {files.length > 0 && (
        <AttachmentGroup>
          {files.map((file, index) => (
            <ChatAttachment
              key={index}
              file={file}
              onRemove={() => remove(file)}
            />
          ))}
        </AttachmentGroup>
      )}
      <div className="flex items-end gap-2">
        <FilePicker
          label="Lampirkan foto atau PDF"
          accept="image/*,application/pdf"
          isDisabled={isReading || files.length >= MAX_ATTACHMENTS}
          onPick={add}
        />
        <Textarea
          name="question"
          rows={1}
          className="max-h-32 min-h-11 resize-none py-2 md:py-2.5"
          aria-label="Pesan untuk Bendahara"
          aria-describedby={hintId}
          placeholder="Tulis pesan"
          maxLength={MAX_QUESTION_LENGTH}
          enterKeyHint="send"
          autoComplete="off"
          onKeyDown={submitOnEnter}
        />
        <Button
          key={String(isBusy)}
          type={isBusy ? "button" : "submit"}
          size="icon"
          className="size-11"
          aria-label={isBusy ? "Hentikan" : "Kirim"}
          disabled={!isBusy && isReading}
          onClick={isBusy ? onStop : undefined}
        >
          {isBusy ? <Icons.close /> : <Icons.send />}
        </Button>
      </div>
      <FieldError>{error}</FieldError>
      <p id={hintId} className="text-xs text-muted-foreground">
        {files.length > 0
          ? "Tutup dulu nomor KTP, NPWP, dan rekeningnya, ya."
          : "Kasus rumit? Pastikan ke kantor pajak."}
      </p>
    </form>
  );
}
