import extractFigures from "./extract-figures";

export default function findUngrounded(
  answer: string,
  grounding: string,
): string[] {
  const known = extractFigures(grounding);
  const isKnown = ({ value, unit, tolerance }: (typeof known)[number]) =>
    known.some(
      (item) => item.unit === unit && Math.abs(item.value - value) <= tolerance,
    );
  return extractFigures(answer)
    .filter((figure) => !isKnown(figure))
    .map(({ text }) => text);
}
