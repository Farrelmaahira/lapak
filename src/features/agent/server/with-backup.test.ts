import { generateText } from "ai";
import { MockLanguageModelV4 } from "ai/test";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { limited, says } from "./fake-models";
import withBackup from "./with-backup";

const newBroken = (error = new Error("mati")) =>
  new MockLanguageModelV4({
    doGenerate: async () => {
      throw error;
    },
  });
const newBackup = () =>
  new MockLanguageModelV4({ doGenerate: async () => says("dari cadangan") });
const ask = (model: ReturnType<typeof withBackup>, abortSignal?: AbortSignal) =>
  generateText({ model, prompt: "halo", maxRetries: 0, abortSignal });

beforeEach(() => {
  vi.spyOn(console, "warn").mockImplementation(() => {});
});
afterEach(() => {
  vi.restoreAllMocks();
  vi.useRealTimers();
});

test("model dicoba berurutan sampai ada yang menjawab", async () => {
  const backup = newBackup();
  const model = withBackup([newBroken(), newBroken(), backup]);
  expect((await ask(model)).text).toBe("dari cadangan");
  expect(console.warn).toHaveBeenCalledTimes(2);
  await expect(ask(withBackup([newBroken(), newBroken()]))).rejects.toThrow(
    "mati",
  );
});

test("pertanyaan yang dibatalkan tidak diteruskan ke cadangan", async () => {
  const backup = newBackup();
  await expect(
    ask(withBackup([newBroken(), backup]), AbortSignal.abort()),
  ).rejects.toThrow();
  expect(backup.doGenerateCalls).toHaveLength(0);
});

test.each([
  ["kena batas", limited, 60_000],
  ["bermasalah", new Error("mati"), 300_000],
])("model yang %s diistirahatkan dulu", async (_name, error, rest) => {
  vi.useFakeTimers({ toFake: ["Date"] });
  const broken = newBroken(error);
  const model = withBackup([broken, newBackup()]);
  await ask(model);
  vi.setSystemTime(Date.now() + rest - 1);
  await ask(model);
  expect(broken.doGenerateCalls).toHaveLength(1);
  vi.setSystemTime(Date.now() + 1);
  await ask(model);
  expect(broken.doGenerateCalls).toHaveLength(2);
});

test("model yang kelamaan menjawab digantikan cadangan dan istirahat 30 menit", async () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.spyOn(AbortSignal, "timeout").mockReturnValue(
    AbortSignal.abort(new DOMException("kelamaan", "TimeoutError")),
  );
  const slow = new MockLanguageModelV4({
    doGenerate: async ({ abortSignal }) => {
      abortSignal?.throwIfAborted();
      return says("terlambat");
    },
  });
  const model = withBackup([slow, newBackup()]);
  expect((await ask(model)).text).toBe("dari cadangan");
  vi.setSystemTime(Date.now() + 1_800_000 - 1);
  await ask(model);
  expect(slow.doGenerateCalls).toHaveLength(1);
  vi.setSystemTime(Date.now() + 1);
  await ask(model);
  expect(slow.doGenerateCalls).toHaveLength(2);
});
