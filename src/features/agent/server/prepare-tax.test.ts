import { beforeEach, expect, test, vi } from "vitest";
import getTaxMonths from "@/features/tax/server/tax-months.service";
import business from "@/dummy/business";
import store from "@/lib/dummy-store";
import type { AgentTask } from "../types";
import getPendingTasks from "./agent.service";
import answer from "./answer";
import decideTask from "./decide-task";
import { calls, model, picks, says, sorts } from "./fake-models";
import proposeSpt from "./propose-spt";

vi.mock("./models", () => import("./fake-models"));

const READY = ["PRD-1", "PRD-2", "PRD-4", "PRD-5", "PRD-7", "PRD-8"];
const signal = new AbortController().signal;
const ask = async (text: string) => {
  const tools: string[] = [];
  const reply = await answer({
    text,
    history: [],
    signal,
    onActivity: () => {},
    onTool: (label) => tools.push(label),
  });
  return { ...reply, tools, tasks: reply.proposals.flatMap((p) => p.tasks) };
};
const approveAll = async (tasks: AgentTask[]) => {
  for (const { id, amount } of tasks)
    await decideTask(id, { kind: "approved", amount }, "Sari");
};
const december = async () => {
  const { omzet, omzetPbjt, pbjt, pphFinal } = (await getTaxMonths())[11];
  return [omzet, omzetPbjt, pbjt, pphFinal];
};

beforeEach(() => {
  vi.resetAllMocks();
  model.guard.mockResolvedValue(picks("boleh"));
  model.checker.mockResolvedValue(picks("didukung"));
});

test("pajak tidak dihitung sebelum koreksi data diputuskan", async () => {
  expect(await december()).toEqual([
    58_554_000, 41_476_000, 4_147_600, 290_270,
  ]);
  model.checker.mockResolvedValueOnce(sorts(READY, ["PRD-3", "PRD-6"]));
  model.agent
    .mockResolvedValueOnce(calls("hitungPajak", { bulan: "Des" }))
    .mockResolvedValueOnce(calls("buatTugas", { bulan: "Des" }));
  const { tools, tasks, text } = await ask("siapkan pajak Desember");

  const [, second] = model.agent.mock.calls;
  expect(second[0].toolChoice).toEqual({ type: "tool", toolName: "buatTugas" });
  expect(JSON.stringify(second[0].prompt)).toContain("Masih ada 2 koreksi");
  expect(JSON.stringify(second[0].prompt)).not.toContain("290.270");
  expect(tools).toEqual(["Menghitung pajak", "Membuat usulan"]);
  expect(tasks.map(({ title }) => title)).toEqual([
    "Gabungkan 2 transaksi dobel",
    "Tandai Es Teh Leci kena PBJT",
  ]);
  expect(text).toContain("Ada 2 hal");
  expect(await december()).toEqual([
    58_554_000, 41_476_000, 4_147_600, 290_270,
  ]);

  await approveAll(tasks);
  expect(await december()).toEqual([
    58_410_000, 45_700_000, 4_570_000, 289_550,
  ]);
  expect(store.sales.recent.map(({ id }) => id)).toContain("TRX-1246");
});

test("habis koreksi, nominalnya dari hitungan dan menunggu keputusan", async () => {
  await expect(proposeSpt()).rejects.toThrow("PPh Final Desember belum");
  model.agent.mockResolvedValueOnce(calls("buatTugas", { bulan: "Des" }));
  const { tasks } = await ask("lanjutkan");
  expect(tasks.map(({ amount }) => amount)).toEqual([289_550, 4_570_000]);
  const [pphFinal, pbjt] = tasks;
  await approveAll([pphFinal]);
  const change = { amount: 4_500_000, reason: "Sudah dipungut platform" };
  await decideTask(pbjt.id, { kind: "changed", ...change }, "Sari");
  expect(await getPendingTasks()).toEqual([]);

  model.agent
    .mockResolvedValueOnce(calls("hitungPajak", { bulan: "Des" }))
    .mockResolvedValueOnce(says("PBJT kamu Rp4.500.000."));
  expect((await ask("berapa PBJT-ku?")).text).toBe("PBJT kamu Rp4.500.000.");
  expect(JSON.stringify(model.agent.mock.lastCall)).not.toContain("platform");
});

test("draf SPT menunggu NPWP dan menyebut yang belum lengkap", async () => {
  await expect(proposeSpt()).rejects.toThrow("NPWP belum diisi");
  business.npwp = "1234567890123456";
  model.agent.mockResolvedValueOnce(calls("susunDrafSpt", {}));
  const { tasks } = await ask("lanjutkan");
  expect(tasks).toMatchObject([
    { title: "Periksa draf SPT 2026", detail: "Belum lengkap: Bukti setor" },
  ]);
});
