interface ReadingListProps {
  readings: { key: string; label: string; color: string; display: string }[];
}

export default function ReadingList({ readings }: ReadingListProps) {
  return (
    <ul className="mt-3">
      {readings.map(({ key, label, color, display }) => (
        <li key={key} className="flex items-center gap-3 py-1.5">
          <span
            className="size-3 shrink-0 rounded-full"
            style={{ background: color }}
            aria-hidden
          />
          <span className="flex-1">{label}</span>
          <b className="tabular-nums">{display}</b>
        </li>
      ))}
    </ul>
  );
}
