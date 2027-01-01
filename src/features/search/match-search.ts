export default function matchSearch(value: string, search: string, keywords: string[] = []) {
  const text = [value, ...keywords].join(" ").toLowerCase();
  return search
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .every((word) => text.includes(word))
    ? 1
    : 0;
}
