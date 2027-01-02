import getSptDraft from "../server/spt.service";
import SptOverview from "./spt-overview";

export default async function SptSection() {
  return <SptOverview draft={await getSptDraft()} />;
}
