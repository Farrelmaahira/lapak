import findUngrounded from "./find-ungrounded";

const CODE_NAME = /\b[a-z]+(?:[A-Z][a-z]+|_[a-z]+)+\b/g;

export default function reviewDraft(
  draft: string,
  grounding: string,
): string[] {
  if (!draft) return ["Jawabanmu kosong."];
  const problems = [];
  const figures = findUngrounded(draft, grounding);
  if (figures.length > 0) {
    problems.push(
      `Angka ini tidak ada di hasil alat: ${figures.join(", ")}. Panggil alat yang sesuai, atau jangan sebut angka itu.`,
    );
  }
  const names = draft.match(CODE_NAME) ?? [];
  if (names.length > 0) {
    problems.push(
      `Jangan menyebut ${names.join(", ")}. Kalau butuh datanya, panggil sendiri alatnya.`,
    );
  }
  return problems;
}
