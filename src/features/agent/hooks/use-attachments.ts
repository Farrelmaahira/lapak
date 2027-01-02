import type { FileUIPart } from "ai";
import { useState } from "react";
import prepareAttachment from "../prepare-attachment";
import {
  ATTACHMENTS_TOO_BIG,
  attachmentsSchema,
  MAX_ATTACHMENT_BYTES,
} from "../schema";
import toAttachment from "../to-attachment";

const UNREADABLE = "File ini tidak bisa dibuka. Pakai foto atau PDF.";

export default function useAttachments() {
  const [files, setFiles] = useState<FileUIPart[]>([]);
  const [error, setError] = useState("");
  const [isReading, setIsReading] = useState(false);

  const add = async (picked: File[]) => {
    if (picked.length === 0) return;
    const isTooBig = picked.some(
      ({ type, size }) =>
        type === "application/pdf" && size > MAX_ATTACHMENT_BYTES,
    );
    if (isTooBig) return setError(ATTACHMENTS_TOO_BIG);
    setIsReading(true);
    const added = await Promise.all(picked.map(prepareAttachment)).catch(
      () => null,
    );
    setIsReading(false);
    if (!added) return setError(UNREADABLE);
    const next = [...files, ...added];
    const result = attachmentsSchema.safeParse(next.map(toAttachment));
    if (!result.success) return setError(result.error.issues[0].message);
    setError("");
    setFiles(next);
  };

  const remove = (file: FileUIPart) => {
    setError("");
    setFiles((current) => current.filter((item) => item !== file));
  };

  const clear = () => {
    setError("");
    setFiles([]);
  };

  return { files, error, isReading, add, remove, clear };
}
