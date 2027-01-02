interface BackupCodeListProps {
  codes: string[];
}

export default function BackupCodeList({ codes }: BackupCodeListProps) {
  return (
    <ul className="grid grid-cols-2 gap-x-2 gap-y-3 rounded-2xl bg-secondary px-3 py-5 text-center font-mono text-sm whitespace-nowrap sm:px-5 sm:text-lg @2xl:grid-cols-5">
      {codes.map((code) => (
        <li key={code}>{code}</li>
      ))}
    </ul>
  );
}
