const MAX_DIGITS = 12;

export default function formatTypedAmount(typed: string, caret = typed.length) {
  const digits = typed.split(",")[0].replace(/\D/g, "").slice(0, MAX_DIGITS);
  const text = digits && Number(digits).toLocaleString("id-ID");

  let digitsAfterCaret = typed.slice(caret).split(",")[0].replace(/\D/g, "").length;
  let position = text.length;
  while (position > 0 && digitsAfterCaret > 0) {
    position -= 1;
    if (text[position] !== ".") digitsAfterCaret -= 1;
  }
  if (text[position - 1] === ".") position -= 1;
  return { text, caret: position };
}
