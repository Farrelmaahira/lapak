import { expect, test } from "vitest";
import business from "@/dummy/business";
import answer from "../server/answer";
import decideTask from "../server/decide-task";
import type { AgentTask, ChatTurn } from "../types";

const CONTINUE = "Usulan tadi sudah aku putuskan: disetujui. Lanjutkan, ya.";
const history: ChatTurn[] = [];

const ask = async (text: string) => {
  const tools: string[] = [];
  const reply = await answer({
    text,
    history,
    signal: AbortSignal.timeout(50_000),
    onActivity: () => {},
    onTool: (label) => tools.push(label),
  });
  history.push({ question: text, answer: reply.text });
  const tasks = reply.proposals.flatMap((proposal) => proposal.tasks);
  return { text: reply.text, tools, tasks };
};

test("siapkan pajak Desember sampai draf SPT", async () => {
  const approveAll = async (tasks: AgentTask[]) => {
    for (const { id, amount } of tasks)
      await decideTask(id, { kind: "approved", amount }, "Sari");
  };
  const corrections = await ask("siapkan pajak Desember");
  expect(corrections.tools).toEqual(
    expect.arrayContaining(["Memeriksa data jualan", "Membuat usulan"]),
  );
  expect(corrections.tasks.map(({ title }) => title)).toEqual([
    "Gabungkan 2 transaksi dobel",
    "Tandai Es Teh Leci kena PBJT",
  ]);
  await approveAll(corrections.tasks);

  const taxes = await ask(CONTINUE);
  expect(taxes.tasks.map(({ amount }) => amount)).toEqual([289_550, 4_570_000]);
  await approveAll(taxes.tasks);

  const refused = await ask(CONTINUE);
  expect(refused.tasks).toEqual([]);
  expect(refused.text).toContain("NPWP");

  business.npwp = "1234567890123456";
  const draft = await ask("NPWP sudah aku isi, lanjutkan draf SPT-nya");
  expect(draft.tasks.map(({ title }) => title)).toEqual([
    "Periksa draf SPT 2026",
  ]);
}, 240_000);
