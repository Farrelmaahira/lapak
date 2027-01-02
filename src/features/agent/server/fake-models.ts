import { APICallError } from "ai";
import { MockLanguageModelV4 } from "ai/test";
import { vi } from "vitest";

const usage = {
  inputTokens: { total: 1, noCache: 1, cacheRead: 0, cacheWrite: 0 },
  outputTokens: { total: 1, text: 1, reasoning: 0 },
};

export const says = (text: string) => ({
  content: [{ type: "text" as const, text }],
  finishReason: { unified: "stop" as const, raw: undefined },
  usage,
  warnings: [],
});

export const picks = (result: string) => says(JSON.stringify({ result }));

export const sorts = (siapSantap: string[], bukan: string[]) =>
  says(JSON.stringify({ siapSantap, bukan }));

export const calls = (toolName: string, input: object) => ({
  content: [
    {
      type: "tool-call" as const,
      toolCallId: crypto.randomUUID(),
      toolName,
      input: JSON.stringify(input),
    },
  ],
  finishReason: { unified: "tool-calls" as const, raw: undefined },
  usage,
  warnings: [],
});

export const limited = new APICallError({
  message: "kuota habis",
  url: "http://test",
  requestBodyValues: {},
  statusCode: 429,
});

export const model = {
  reader: vi.fn(),
  guard: vi.fn(),
  agent: vi.fn(),
  checker: vi.fn(),
};

const fakeModels = {
  reader: new MockLanguageModelV4({ doGenerate: model.reader }),
  guard: new MockLanguageModelV4({ doGenerate: model.guard }),
  agent: new MockLanguageModelV4({ doGenerate: model.agent }),
  checker: new MockLanguageModelV4({ doGenerate: model.checker }),
};

export default fakeModels;
