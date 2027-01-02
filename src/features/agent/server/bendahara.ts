import { isStepCount, ToolLoopAgent } from "ai";
import collectCards from "./collect-cards";
import findCorrections from "./find-corrections";
import models from "./models";
import tools from "./tools";

const MAX_STEPS = 8;
const NEEDS_CLEAN_DATA = ["periksaData", "hitungPajak", "susunDrafSpt"];

export default function createBendahara(
  instructions: string,
  signal: AbortSignal,
) {
  return new ToolLoopAgent({
    model: models.agent,
    instructions,
    tools,
    prepareStep: async ({ messages, steps }) => {
      const hasChecked = steps.some(({ toolCalls }) =>
        toolCalls.some(({ toolName }) => NEEDS_CLEAN_DATA.includes(toolName)),
      );
      if (hasChecked && (await findCorrections(signal)).length > 0)
        return { toolChoice: { type: "tool", toolName: "buatTugas" } };
      const hasResult = messages.some(({ role }) => role === "tool");
      return { toolChoice: hasResult ? "auto" : "required" };
    },
    stopWhen: [
      isStepCount(MAX_STEPS),
      ({ steps }) => collectCards(steps).proposals.length > 0,
    ],
    temperature: 0.2,
    maxRetries: 0,
    maxOutputTokens: 1_500,
    providerOptions: {
      groq: { reasoningFormat: "hidden" },
      google: { thinkingConfig: { thinkingLevel: "low" } },
    },
  });
}
