import type { FileUIPart } from "ai";
import readDataUrl from "@/lib/read-data-url";
import shrinkPhoto from "@/lib/shrink-photo";

export default async function prepareAttachment(
  file: File,
): Promise<FileUIPart> {
  const isPdf = file.type === "application/pdf";
  return {
    type: "file",
    filename: file.name,
    mediaType: isPdf ? "application/pdf" : "image/jpeg",
    url: await (isPdf ? readDataUrl(file) : shrinkPhoto(file)),
  };
}
