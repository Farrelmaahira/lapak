import type { FileUIPart } from "ai";
import type { FormEvent, KeyboardEvent } from "react";
import useAttachments from "./use-attachments";

const DEFAULT_TEXT = "Tolong cek lampiran ini.";

export default function useChatForm(
  isBusy: boolean,
  onSend: (text: string, files: FileUIPart[]) => void,
) {
  const attachments = useAttachments();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isBusy || attachments.isReading) return;
    const written = new FormData(event.currentTarget).get("question");
    const fallback = attachments.files.length > 0 ? DEFAULT_TEXT : "";
    const text = String(written).trim() || fallback;
    if (!text) return;
    onSend(text, attachments.files);
    attachments.clear();
    event.currentTarget.reset();
  };

  const submitOnEnter = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (
      event.key !== "Enter" ||
      event.shiftKey ||
      event.nativeEvent.isComposing
    )
      return;
    event.preventDefault();
    event.currentTarget.form?.requestSubmit();
  };

  return { attachments, submit, submitOnEnter };
}
