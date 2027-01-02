import type { FileUIPart } from "ai";

export default function toAttachment({ mediaType, url }: FileUIPart) {
  return { mediaType, data: url.slice(url.indexOf(",") + 1) };
}
