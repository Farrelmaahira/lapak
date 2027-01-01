"use client";

import * as React from "react";
import { Command as CommandPrimitive } from "cmdk";
import { useMergedRefs } from "@base-ui/utils/useMergedRefs";
import { IconSearch } from "@tabler/icons-react";
import cn from "@/lib/cn";
import CommandInput from "@/components/ui/command/command-input";

interface FacetedInputProps extends React.ComponentProps<typeof CommandPrimitive.Input> {
  variant?: "default" | "line";
}

export default function FacetedInput({
  variant = "default",
  className,
  ref,
  ...props
}: FacetedInputProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const composedRef = useMergedRefs(ref, inputRef);

  React.useEffect(() => {
    const input = inputRef.current;
    const root = input?.closest("[cmdk-root]");
    if (!input || !root) return;

    const onSync = () => {
      const id = root.querySelector("[cmdk-item][aria-selected='true']")?.id;
      if (!id) {
        input.removeAttribute("aria-activedescendant");
        return;
      }
      if (input.getAttribute("aria-activedescendant") !== id) {
        input.setAttribute("aria-activedescendant", id);
      }
    };

    onSync();
    const observer = new MutationObserver(onSync);
    observer.observe(root, {
      subtree: true,
      childList: true,
      attributeFilter: ["aria-selected", "aria-activedescendant"],
    });
    return () => observer.disconnect();
  }, []);

  if (variant === "line") {
    return (
      <div
        data-slot="faceted-input-wrapper"
        data-variant="line"
        className="-mx-0.5 -mt-0.5 mb-0.5 flex h-9 items-center gap-2 border-b px-3.5"
      >
        <IconSearch className="size-4 shrink-0 text-muted-foreground" />
        <CommandPrimitive.Input
          ref={composedRef}
          data-slot="faceted-input"
          className={cn(
            "h-full w-full bg-transparent text-sm outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
            className,
          )}
          {...props}
        />
      </div>
    );
  }

  return (
    <CommandInput ref={composedRef} data-slot="faceted-input" className={className} {...props} />
  );
}
