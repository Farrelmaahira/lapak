import type { Proposal } from "../types";
import findCorrections from "./find-corrections";
import saveTask from "./save-task";

export default async function proposeCorrections(
  signal?: AbortSignal,
): Promise<Proposal | null> {
  const corrections = await findCorrections(signal);
  if (corrections.length === 0) return null;
  return {
    message: `Ada ${corrections.length} hal yang perlu kamu cek dulu sebelum pajaknya dihitung.`,
    tasks: corrections.map(saveTask),
  };
}
