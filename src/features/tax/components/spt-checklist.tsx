import StatusBadge from "@/components/atoms/status-badge";
import SectionCard from "@/components/molecules/section-card";
import type { SptCheck } from "../types";

interface SptChecklistProps {
  checks: SptCheck[];
}

export default function SptChecklist({ checks }: SptChecklistProps) {
  const missing = checks.filter(({ isComplete }) => !isComplete).length;
  return (
    <SectionCard
      title="Kelengkapan data"
      description={
        missing ? `${missing} hal masih bolong` : "Semua data sudah lengkap"
      }
    >
      <ul>
        {checks.map(({ label, detail, isComplete }) => (
          <li
            key={label}
            className="flex items-center justify-between gap-4 py-3"
          >
            <div>
              <p className="font-medium">{label}</p>
              <p className="text-sm text-muted-foreground">{detail}</p>
            </div>
            <StatusBadge tone={isComplete ? "success" : "warning"}>
              {isComplete ? "Lengkap" : "Bolong"}
            </StatusBadge>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}
