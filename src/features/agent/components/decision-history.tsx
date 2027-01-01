import EmptyState from "@/components/molecules/empty-state";
import Tabs from "@/components/ui/tabs/tabs";
import TabsContent from "@/components/ui/tabs/tabs-content";
import TabsList from "@/components/ui/tabs/tabs-list";
import TabsTrigger from "@/components/ui/tabs/tabs-trigger";
import decisionLabels from "../decision-labels";
import type { Decision } from "../types";
import DecisionTable from "./decision-table";

interface DecisionHistoryProps {
  decisions: Decision[];
}

export default function DecisionHistory({ decisions }: DecisionHistoryProps) {
  if (decisions.length === 0) {
    return (
      <EmptyState
        illustration="meditating"
        title="Belum ada riwayat"
        description="Tugas yang sudah kamu putuskan tercatat di sini."
      />
    );
  }
  const tabs = [
    { value: "all", label: "Semua", rows: decisions },
    ...Object.entries(decisionLabels).map(([kind, { label }]) => ({
      value: kind,
      label,
      rows: decisions.filter((decision) => decision.kind === kind),
    })),
  ];
  return (
    <Tabs defaultValue="all" className="gap-6">
      <TabsList>
        {tabs.map(({ value, label }) => (
          <TabsTrigger key={value} value={value} className="max-sm:px-2.5">
            {label}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabs.map(({ value, label, rows }) => (
        <TabsContent key={value} value={value}>
          {rows.length > 0 ? (
            <DecisionTable decisions={rows} />
          ) : (
            <EmptyState
              illustration="float"
              title={`Belum ada yang ${label.toLowerCase()}`}
              description="Coba lihat kelompok lainnya."
            />
          )}
        </TabsContent>
      ))}
    </Tabs>
  );
}
