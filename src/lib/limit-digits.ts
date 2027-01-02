/** Membuang selain angka dan kelebihannya. Kursor tetap setelah angka yang sama. */
export default function limitDigits(typed: string, max: number, caret = typed.length) {
  const text = typed.replace(/\D/g, "").slice(0, max);
  const digitsBeforeCaret = typed.slice(0, caret).replace(/\D/g, "").length;
  return { text, caret: Math.min(digitsBeforeCaret, text.length) };
}
