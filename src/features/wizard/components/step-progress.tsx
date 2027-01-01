import cn from "@/lib/cn";

interface StepProgressProps {
  index: number;
  total: number;
}

export default function StepProgress({ index, total }: StepProgressProps) {
  return (
    <div className="mb-7">
      <p className="font-medium text-muted-foreground" aria-live="polite">
        Langkah {index + 1} dari {total}
      </p>
      <div aria-hidden className="mt-3 flex gap-1.5">
        {Array.from({ length: total }, (_, step) => (
          <span
            key={step}
            className={cn(
              "h-2 flex-1 rounded-full transition-colors duration-300",
              step <= index ? "bg-chart-1" : "bg-secondary",
            )}
          />
        ))}
      </div>
    </div>
  );
}
