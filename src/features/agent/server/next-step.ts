import year from "@/dummy/year";
import getTaxMonths from "@/features/tax/server/tax-months.service";
import findDecision from "../domain/find-decision";
import getPendingTasks from "./agent.service";
import getDecisions from "./decisions.service";

export default async function nextStep(): Promise<string> {
  const [pending, decisions, months] = await Promise.all([
    getPendingTasks(),
    getDecisions(),
    getTaxMonths(),
  ]);
  if (pending.length > 0)
    return `ingatkan bahwa ${pending.length} usulan masih menunggu keputusan pemilik di Beranda`;

  const latest = months[months.length - 1];
  const { month } = latest;
  const taxes = (["pphFinal", "pbjt"] as const)
    .filter((tax) => latest[tax] > 0)
    .map((tax) => findDecision(decisions, { kind: "tax", tax, month }));
  if (taxes.some((decision) => !decision))
    return `panggil rekapOmzet dan hitungPajak untuk ${month} sekaligus, lalu buatTugas untuk ${month}`;
  if (taxes.some((decision) => decision?.kind === "rejected"))
    return "tanyakan apa yang kurang pas dari nominal pajak yang ditolak";

  const spt = findDecision(decisions, { kind: "spt", year });
  if (!spt) return "panggil susunDrafSpt";
  return spt.kind === "rejected"
    ? "tanyakan apa yang kurang pas dari draf SPT-nya"
    : "ingatkan pemilik mengisi SPT-nya sendiri di Coretax";
}
