"use client";

import Button from "@/components/ui/button/button";
import useInlineEditing from "@/hooks/use-inline-editing";

interface SecurityRowProps {
  title: string;
  description: string;
  status?: React.ReactNode;
  actionLabel: string;
  children: (close: () => void) => React.ReactNode;
}

export default function SecurityRow(props: SecurityRowProps) {
  const { title, description, status, actionLabel, children } = props;
  const { isEditing, start, stop, buttonRef } = useInlineEditing();
  return (
    <section aria-label={title}>
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <div className="min-w-0 flex-1 basis-60">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h2 className="font-medium">{title}</h2>
            {status}
          </div>
          <p className="mt-1 max-w-prose text-muted-foreground">
            {description}
          </p>
        </div>
        <Button
          ref={buttonRef}
          variant="outline"
          aria-expanded={isEditing}
          onClick={isEditing ? stop : start}
        >
          {isEditing ? "Batal" : actionLabel}
        </Button>
      </div>
      {isEditing && <div className="mt-5">{children(stop)}</div>}
    </section>
  );
}
