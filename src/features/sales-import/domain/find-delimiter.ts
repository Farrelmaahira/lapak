/** Excel berbahasa Indonesia memisahkan kolom dengan titik koma, bukan koma. */
export default function findDelimiter(text: string) {
  const sample = text.slice(0, 5_000);
  const [best] = [",", ";", "\t"].toSorted(
    (a, b) => sample.split(b).length - sample.split(a).length,
  );
  return best;
}
