import answers from "@/dummy/agent-answers";

export default async function getAnswers(): Promise<Record<string, string>> {
  return answers;
}
