import { generateText, type LanguageModel, type Output } from "ai";

interface Classification<Result> {
  model: LanguageModel;
  policy: string;
  input: object;
  output: Output.Output<Result>;
  maxOutputTokens?: number;
  signal?: AbortSignal;
}

export default async function classify<Result>({
  model,
  policy,
  input,
  output,
  maxOutputTokens = 800,
  signal,
}: Classification<Result>): Promise<Result> {
  const result = await generateText({
    model,
    instructions: policy,
    prompt: JSON.stringify(input),
    output,
    temperature: 0,
    maxOutputTokens,
    providerOptions: {
      groq: { reasoningEffort: "low" },
      google: { thinkingConfig: { thinkingLevel: "minimal" } },
    },
    maxRetries: 0,
    abortSignal: signal,
  });
  return result.output;
}
