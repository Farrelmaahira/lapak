import { tool } from "ai";
import { z } from "zod";
import taxRules, { RULE_TOPICS } from "@/features/tax/knowledge/tax-rules";

const index = RULE_TOPICS.map(
  (topic) => `${topic}: ${taxRules[topic].title}`,
).join("\n");

const bacaAturan = tool({
  description: `Baca catatan aturan pajak dari sumber resmi. Pilih 1 sampai 3 topik.\n${index}`,
  inputSchema: z.object({ topik: z.array(z.enum(RULE_TOPICS)).min(1).max(3) }),
  execute: async ({ topik }) => topik.map((topic) => taxRules[topic]),
  toModelOutput: ({ output }) => ({
    type: "text",
    value: output.map(({ title, facts }) => `${title}\n${facts}`).join("\n\n"),
  }),
});

export default bacaAturan;
