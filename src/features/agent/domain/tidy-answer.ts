export default function tidyAnswer(text: string) {
  return text
    .replace(/\*\*|__|`|^#+ /gm, "")
    .replace(/\d{1,3}(?:[\u0020\u00a0\u202f]\d{3})+(?![\d.,]*\d)/g, (number) =>
      number.replace(/\s/g, "."),
    )
    .replace(/\d{1,3}(?:,\d{3})+(?![\d.,]*\d)/g, (number) =>
      number.replaceAll(",", "."),
    )
    .replace(/(\d)\s+%/g, "$1%")
    .replace(/(?<=[.:)]) (?=\d{1,2}\. \p{Lu})/gu, "\n")
    .replace(/[ \t]+$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
