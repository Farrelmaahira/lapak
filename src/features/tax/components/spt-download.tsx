import getSptDraft from "../server/spt.service";
import DownloadSptButton from "./download-spt-button";

export default async function SptDownload() {
  const draft = await getSptDraft();
  return draft.months.length > 0 && <DownloadSptButton draft={draft} />;
}
