"use client";

import * as React from "react";
import {
  IconCircleCheck,
  IconInfoCircle,
  IconAlertTriangle,
  IconAlertOctagon,
  IconLoader,
} from "@tabler/icons-react";

interface ToastIconProps {
  type: string | undefined;
}

export default function ToastIcon({ type }: ToastIconProps) {
  let icon: React.ReactNode = null;

  if (type === "success") {
    icon = <IconCircleCheck aria-hidden="true" />;
  }

  if (type === "info") {
    icon = <IconInfoCircle aria-hidden="true" />;
  }

  if (type === "warning") {
    icon = <IconAlertTriangle aria-hidden="true" />;
  }

  if (type === "error") {
    icon = <IconAlertOctagon className="text-destructive" aria-hidden="true" />;
  }

  if (type === "loading") {
    icon = <IconLoader className="animate-spin" aria-hidden="true" />;
  }

  if (!icon) {
    return null;
  }

  return (
    <span
      data-slot="toast-icon"
      className="shrink-0 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4"
    >
      {icon}
    </span>
  );
}
