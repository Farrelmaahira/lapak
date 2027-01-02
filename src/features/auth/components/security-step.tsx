"use client";

import { useEffect, useRef } from "react";

interface SecurityStepProps {
  title: string;
  description: React.ReactNode;
  children: React.ReactNode;
}

export default function SecurityStep(props: SecurityStepProps) {
  const { title, description, children } = props;
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => headingRef.current?.focus(), []);
  return (
    <div className="@container">
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="text-lg font-semibold tracking-tight outline-none"
      >
        {title}
      </h3>
      <p className="mt-1 mb-5 max-w-prose text-muted-foreground">
        {description}
      </p>
      {children}
    </div>
  );
}
