import reviewDraft from "../domain/review-draft";
import judgeAnswer from "./judge-answer";

const UNSUPPORTED =
  "Ada bagian yang tidak didukung hasil alat. Hapus bagian itu, atau panggil bacaAturan untuk topiknya.";

interface Draft {
  question: string;
  draft: string;
  facts: string;
  instructions: string;
  signal: AbortSignal;
}

export default async function checkDraft({
  question,
  draft,
  facts,
  instructions,
  signal,
}: Draft) {
  const problems = reviewDraft(
    draft,
    [instructions, facts, question].join("\n"),
  );
  if (problems.length > 0) {
    return {
      verdict: "tidak didukung",
      correction: problems.join(" "),
    } as const;
  }
  const verdict = await judgeAnswer(
    { pertanyaan: question, catatan: facts, jawaban: draft },
    signal,
  );
  return { verdict, correction: UNSUPPORTED };
}
