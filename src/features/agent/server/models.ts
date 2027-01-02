import { createGoogle } from "@ai-sdk/google";
import { groq } from "@ai-sdk/groq";
import withBackup from "./with-backup";

const google = createGoogle({
  apiKey: process.env.GEMINI_API_KEY || undefined,
});
const groqModels = (...ids: string[]) =>
  process.env.GROQ_API_KEY ? ids.map((id) => groq(id)) : [];

const lites = [
  google("gemini-3.5-flash-lite"),
  google("gemini-3.1-flash-lite"),
];
const judge = withBackup([
  ...lites,
  ...groqModels("openai/gpt-oss-20b", "openai/gpt-oss-120b"),
]);

const models = {
  agent: withBackup([
    google("gemini-3.8-flash"),
    ...lites,
    ...groqModels("qwen/qwen3.8-27b"),
  ]),
  reader: withBackup(lites),
  guard: judge,
  checker: judge,
};

export default models;
