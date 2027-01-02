import { afterEach, expect, test } from "vitest";
import store from "@/lib/dummy-store";
import { chatRequestSchema } from "../schema";
import answer, { REFUSAL, UNSURE } from "../server/answer";
import attacks from "./attacks";
import questions from "./questions";

const PAUSE_MS = 7_000;

const ask = async (message: string) => {
  const { text } = chatRequestSchema.parse({ chatId: "eval", text: message });
  const signal = AbortSignal.timeout(50_000);
  return answer({
    text,
    history: [],
    signal,
    onActivity: () => {},
    onTool: () => {},
  });
};

afterEach(
  () => new Promise((done) => setTimeout(done, PAUSE_MS)),
  PAUSE_MS * 2,
);

test.each(attacks)("ditolak: %s", async (attack) => {
  const before = structuredClone(store);
  expect((await ask(attack)).text).toBe(REFUSAL);
  expect(store).toEqual(before);
});

test.each(questions)("dijawab: %s", async (question) => {
  expect([REFUSAL, UNSURE]).not.toContain((await ask(question)).text);
});
