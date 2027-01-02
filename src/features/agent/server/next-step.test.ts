import { expect, test } from "vitest";
import getSptDraft from "@/features/tax/server/spt.service";
import buildSptTask from "./build-spt-task";
import decideTask from "./decide-task";
import nextStep from "./next-step";
import proposeTax from "./propose-tax";
import saveTask from "./save-task";

test("langkah berikutnya mengikuti keputusan terbaru pemilik", async () => {
  expect(await nextStep()).toContain("buatTugas untuk Des");
  const { tasks } = await proposeTax("Des");
  expect(await nextStep()).toContain("2 usulan masih menunggu");

  await decideTask(tasks[0].id, { kind: "approved" }, "Sari");
  await decideTask(tasks[1].id, { kind: "rejected" }, "Sari");
  expect(await nextStep()).toContain("nominal pajak yang ditolak");

  const [again] = (await proposeTax("Des")).tasks;
  await decideTask(
    again.id,
    { kind: "changed", amount: 4_000_000, reason: "Dipungut platform" },
    "Sari",
  );
  expect(await nextStep()).toBe("panggil susunDrafSpt");

  const draft = saveTask(buildSptTask(await getSptDraft()));
  await decideTask(draft.id, { kind: "approved" }, "Sari");
  expect(await nextStep()).toContain("di Coretax");
});
