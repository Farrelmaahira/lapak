import { expect, test } from "vitest";
import type { AgentTask, Decision, SavedTurn } from "../types";
import restoreChat from "./restore-chat";

const task = (id: string, productId: string, title = id): AgentTask => ({
  id,
  title,
  detail: "",
  reason: "",
  action: { kind: "pbjtStatus", productId, isPbjt: true },
});
const turn = (id: string, tasks: AgentTask[]): SavedTurn => ({
  id,
  question: `tanya ${id}`,
  answer: "jawab",
  isVerified: true,
  parts: [
    { type: "text", text: "jawab" },
    { type: "data-proposal", data: { message: "jawab", tasks } },
  ],
});
const decision: Decision = {
  id: "KPT-1",
  title: "Tandai",
  kind: "rejected",
  by: "Sari",
  at: "2027-01-02T08:00:00.000Z",
  note: "",
  action: { kind: "pbjtStatus", productId: "PRD-2", isPbjt: true },
};

test("usulan lama tampil sesuai keadaannya sekarang", () => {
  const turns = [turn("A", [task("1", "PRD-1"), task("2", "PRD-2")])];
  const pending = [task("1", "PRD-1", "Judul terbaru")];
  const { messages, decisions } = restoreChat(turns, pending, [decision]);
  expect(messages.map(({ id, role }) => [id, role])).toEqual([
    ["A-tanya", "user"],
    ["A", "assistant"],
  ]);
  expect(messages[1].parts[1]).toMatchObject({
    data: { tasks: [{ id: "1", title: "Judul terbaru" }, { id: "2" }] },
  });
  expect(decisions).toEqual({ "2": "rejected" });
});

test("usulan yang sudah tidak berlaku tidak menyisakan tombol mati", () => {
  const { messages, decisions } = restoreChat(
    [turn("B", [task("3", "PRD-3")])],
    [],
    [decision],
  );
  expect(messages[1].parts).toEqual([{ type: "text", text: "jawab" }]);
  expect(decisions).toEqual({});
});
