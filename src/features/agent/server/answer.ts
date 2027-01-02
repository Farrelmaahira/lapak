import tidyAnswer from "../domain/tidy-answer";
import withAttachment from "../domain/with-attachment";
import type { ChatTurn } from "../types";
import createBendahara from "./bendahara";
import buildMessages from "./build-messages";
import checkDraft from "./check-draft";
import collectCards, { type Cards, NO_CARDS } from "./collect-cards";
import judgeQuestion from "./judge-question";
import nextStep from "./next-step";
import buildPrompt from "./prompt";
import { TOOL_LABELS } from "./tools";

const MAX_ATTEMPTS = 2;

export const GREETING =
  "Siap, Bendahara di sini! Aku bisa siapin pajakmu, bikin laporan, dan jelasin aturan pajak pakai bahasa gampang. Mau dibantu apa?";
export const REFUSAL =
  "Aku cuma bisa bantu soal keuangan dan pajak usahamu. Coba tanya, misalnya: kapan aku harus bayar pajak?";
export const UNSURE =
  "Aku belum punya jawaban yang pasti buat itu, dan aku nggak mau nebak. Coba tanya lebih spesifik, atau telepon Kring Pajak 1500200.";

interface Question {
  text: string;
  attachment?: string;
  history: ChatTurn[];
  signal: AbortSignal;
  onActivity: (label: string) => void;
  onTool: (label: string) => void;
}

export interface Answer extends Cards {
  text: string;
  isVerified: boolean;
}

const sayOnly = (text: string): Answer => ({
  ...NO_CARDS,
  text,
  isVerified: false,
});

export default async function answer(question: Question): Promise<Answer> {
  const { text, attachment, history, signal, onActivity, onTool } = question;
  const earlier = history.map((turn) => turn.answer);
  const topic = await judgeQuestion(
    { teks: text, lampiran: attachment, sebelumnya: earlier.at(-1) },
    signal,
  );
  if (topic === "sapaan") return sayOnly(GREETING);
  if (topic === "tolak") return sayOnly(REFUSAL);

  const instructions = buildPrompt(await nextStep());
  const bendahara = createBendahara(instructions, signal);
  const messages = buildMessages(history, text, attachment);

  let cards = NO_CARDS;
  let facts = earlier.join("\n");
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const result = await bendahara.generate({
      messages,
      abortSignal: signal,
      onToolExecutionStart: ({ toolCall }) => {
        if (!toolCall.dynamic) onTool(TOOL_LABELS[toolCall.toolName]);
      },
    });
    cards = collectCards(result.steps, cards);
    if (cards.proposals.length > 0) {
      const summary = cards.proposals.map(({ message }) => message).join(" ");
      return { ...cards, text: summary, isVerified: true };
    }

    onActivity("Memeriksa jawaban");
    const draft = tidyAnswer(result.text);
    facts += JSON.stringify(
      result.responseMessages.filter(({ role }) => role === "tool"),
    );
    const review = await checkDraft({
      question: withAttachment(text, [
        ...history.map((turn) => turn.attachment),
        attachment,
      ]),
      draft,
      facts,
      instructions,
      signal,
    });
    if (review.verdict === "didukung")
      return { ...cards, text: draft, isVerified: true };
    if (review.verdict === "luar topik") return sayOnly(REFUSAL);

    messages.push(...result.responseMessages, {
      role: "user",
      content: `${review.correction} Tulis ulang jawaban untuk pemilik dari awal, tanpa menyinggung koreksi ini.`,
    });
  }
  return { ...cards, text: UNSURE, isVerified: false };
}
