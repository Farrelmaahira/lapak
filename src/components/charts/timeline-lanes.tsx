import cn from "@/lib/cn";

const CELLS = {
  done: { className: "bg-chart-2", label: "Sudah disetor" },
  due: { className: "bg-chart-1", label: "Perlu disiapkan" },
  none: { className: "bg-border", label: "Tidak ada" },
};

export interface TimelineLane {
  label: string;
  detail: string;
  cells: (keyof typeof CELLS)[];
}

interface TimelineLanesProps {
  columns: string[];
  lanes: TimelineLane[];
}

export default function TimelineLanes({ columns, lanes }: TimelineLanesProps) {
  return (
    <div className="@container relative">
      <table className="w-full table-fixed border-separate border-spacing-x-0.5 border-spacing-y-3 @xl:border-spacing-x-1">
        <thead>
          <tr className="text-xs text-muted-foreground">
            <td className="w-20 @xl:w-40" />
            {columns.map((column) => (
              <th key={column} scope="col" className="font-normal">
                <span className="@xl:hidden" aria-hidden>
                  {column[0]}
                </span>
                <span className="sr-only @xl:not-sr-only">{column}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {lanes.map(({ label, detail, cells }) => (
            <tr key={label}>
              <th scope="row" className="text-left leading-tight font-normal">
                {label}
                <span className="block text-xs text-muted-foreground @xl:text-sm">{detail}</span>
              </th>
              {cells.map((cell, index) => (
                <td key={columns[index]} title={`${columns[index]}: ${CELLS[cell].label}`}>
                  <div className={cn("h-5 rounded-full", CELLS[cell].className)} />
                  <span className="sr-only">{CELLS[cell].label}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
        {Object.values(CELLS).map(({ className, label }) => (
          <li key={label} className="flex items-center gap-2">
            <span className={cn("h-3 w-5 rounded-full", className)} aria-hidden />
            {label}
          </li>
        ))}
      </ul>
    </div>
  );
}
