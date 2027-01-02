import { beforeEach, expect, test, vi } from "vitest";
import agentTasks from "@/dummy/agent-tasks";
import type { AgentTask } from "@/features/agent/types";
import getSales from "@/features/sales/server/sales.service";
import getSession from "@/lib/auth/get-session";
import store from "@/lib/dummy-store";
import { POST } from "./route";

vi.mock("@/lib/auth/get-session", () => ({
  default: vi.fn(() => ({ user: { name: "Sari" } })),
}));

const [PPH, PBJT, DUPLICATE, TEA] = ["TGS-31", "TGS-32", "TGS-33", "TGS-34"];
const teaTask: AgentTask = {
  id: TEA,
  title: "Tandai Es Teh Leci kena PBJT",
  detail: "Dari tidak kena jadi kena PBJT",
  reason: "Minuman siap santap",
  action: { kind: "pbjtStatus", productId: "PRD-8", isPbjt: true },
};
const decide = (id: string, body: object) =>
  POST(
    new Request("http://test", { method: "POST", body: JSON.stringify(body) }),
    { params: Promise.resolve({ id }) },
  );
const isTeaPbjt = () => store.products.find(({ id }) => id === "PRD-8")?.isPbjt;

beforeEach(() => {
  store.tasks = [...structuredClone(agentTasks), teaTask];
});

test("nominal yang diubah tercatat dengan alasan dan tidak bisa dua kali", async () => {
  const body = { kind: "changed", amount: 300_000, reason: "Sudah dipotong" };
  const response = await decide(PPH, body);
  expect((await response.json()).data.kind).toBe("changed");
  expect(store.decisions[0]).toMatchObject({
    title: "Siapkan PPh Final Desember",
    by: "Sari",
    amount: 300_000,
    note: expect.stringContaining("Sudah dipotong"),
  });
  expect((await decide(PPH, body)).status).toBe(404);
});

test("keputusan yang tidak cocok dengan tugasnya atau berisi field asing ditolak", async () => {
  const change = { kind: "changed", amount: 1, reason: "Coba ubah" };
  const statuses = await Promise.all([
    decide(DUPLICATE, change),
    decide(DUPLICATE, { kind: "pbjtStatus", isPbjt: true }),
    decide(PPH, { ...change, reason: "" }),
    decide(PPH, { kind: "approved", by: "Orang lain" }),
  ]);
  expect(statuses.map(({ status }) => status)).toEqual([422, 422, 422, 422]);
  expect(store.tasks).toHaveLength(4);
});

test("keputusan butuh login dan nominal yang sama dengan yang dilihat pemilik", async () => {
  expect((await decide(PBJT, { kind: "approved", amount: 1 })).status).toBe(
    409,
  );
  vi.mocked(getSession).mockResolvedValueOnce(null);
  expect((await decide(PBJT, { kind: "approved" })).status).toBe(401);
  expect((await decide(PBJT, { kind: "approved" })).status).toBe(200);
});

test("transaksi dobel: ditolak tidak mengubah data, disetujui keluar dari omzet", async () => {
  const before = (await getSales()).summary;
  const reject = { kind: "rejected", reason: "Memang beli dua kali" };
  expect((await decide(DUPLICATE, reject)).status).toBe(200);
  expect(store.decisions[0].note).toBe("Memang beli dua kali");
  expect((await getSales()).summary).toEqual(before);

  store.tasks = structuredClone(agentTasks);
  expect((await decide(DUPLICATE, { kind: "approved" })).status).toBe(200);
  const { summary, recent } = await getSales();
  expect(before.thisMonth - summary.thisMonth).toBe(144_000);
  expect(before.todayCount - summary.todayCount).toBe(1);
  expect(recent.find(({ id }) => id === "TRX-1246")?.isDuplicate).toBe(true);
});

test("status PBJT mengikuti pilihan pemilik", async () => {
  await decide(TEA, { kind: "pbjtStatus", isPbjt: false });
  expect(isTeaPbjt()).toBe(false);
  expect(store.decisions[0]).toMatchObject({
    kind: "changed",
    note: "Dipilih tidak kena PBJT",
  });

  store.tasks.push(teaTask);
  await decide(TEA, { kind: "approved" });
  expect(isTeaPbjt()).toBe(true);
  expect(store.decisions[0].kind).toBe("approved");
});
