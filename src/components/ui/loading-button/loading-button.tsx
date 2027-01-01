"use client";

import Button from "@/components/ui/button/button";
import cn from "@/lib/cn";
import Spinner from "@/components/ui/spinner/spinner";
import { type LoadingButtonProps } from "./loading-button-types";

export default function LoadingButton({
  loading = false,
  loadingLabel = "Loading…",
  disabled,
  className,
  children,
  ...props
}: LoadingButtonProps) {
  const gap = props.size === "sm" || props.size === "xs" ? "gap-1" : "gap-1.5";
  return (
    <>
      <Button
        {...props}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        className={cn("relative", loading && "disabled:opacity-100", className)}
      >
        {loading && <Spinner aria-hidden className="absolute inset-0 m-auto" />}
        <span className={cn("inline-flex items-center", gap, loading && "opacity-0")}>
          {children}
        </span>
      </Button>
      <span role="status" aria-live="polite" className="sr-only">
        {loading ? loadingLabel : ""}
      </span>
    </>
  );
}
