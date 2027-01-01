export default function sumBy<Item>(items: Item[], pick: (item: Item) => number) {
  return items.reduce((sum, item) => sum + pick(item), 0);
}
