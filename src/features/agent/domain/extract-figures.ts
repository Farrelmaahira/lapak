export interface Figure {
  text: string;
  value: number;
  unit: string;
  tolerance: number;
}

const SCALES: Record<string, number> = {
  ribu: 1e3,
  rb: 1e3,
  juta: 1e6,
  jt: 1e6,
  miliar: 1e9,
  milyar: 1e9,
  m: 1e9,
  triliun: 1e12,
};
const MONTH_NAMES =
  "januari|februari|maret|april|mei|juni|juli|agustus|september|oktober|november|desember";
const FIGURE = new RegExp(
  `(tanggal\\s+|rp\\.?\\s*)?(\\d+(?:[.,]\\d+)*)(?:\\s*(%)|\\s*(ribu|rb|juta|jt|miliar|milyar|m|triliun|persen|hari|bulan|tahun(?!\\s+\\d{4})|${MONTH_NAMES})(?!\\p{L}))?`,
  "giu",
);

export default function extractFigures(text: string): Figure[] {
  return [...text.matchAll(FIGURE)].flatMap(
    ([match, prefix, digits, percent, word = ""]) => {
      const isGrouped = /^\d{1,3}(\.\d{3})+(,\d+)?$/.test(digits);
      const number = Number(
        (isGrouped ? digits.replaceAll(".", "") : digits).replace(",", "."),
      );
      const name = word.toLowerCase();
      const scale = SCALES[name];
      const figure = {
        text: match.trim(),
        value: number,
        unit: "",
        tolerance: 0,
      };
      if (scale) {
        const decimals = isGrouped ? 0 : (digits.split(/[.,]/)[1]?.length ?? 0);
        const value = Math.round(number * scale);
        return {
          ...figure,
          value,
          tolerance: Math.min(scale / 10 ** decimals / 2, value / 100),
        };
      }
      if (percent || name === "persen") return { ...figure, unit: "%" };
      const isDate =
        /^tanggal/i.test(prefix ?? "") || (name && MONTH_NAMES.includes(name));
      if (isDate || name) {
        return number === 1
          ? []
          : { ...figure, unit: isDate ? "tanggal" : name };
      }
      const isYear = /^(19|20)\d{2}$/.test(digits);
      return !prefix && (isYear || number < 1000) ? [] : figure;
    },
  );
}
