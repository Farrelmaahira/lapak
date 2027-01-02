"use client";

import { Popover as PopoverPrimitive } from "@base-ui/react/popover";
import { useRef } from "react";
import Icons from "@/components/icons";
import Button from "@/components/ui/button/button";
import PopoverContent from "@/components/ui/popover/popover-content";
import PopoverTitle from "@/components/ui/popover/popover-title";
import PopoverTrigger from "@/components/ui/popover/popover-trigger";

interface FloatingPanelProps {
  character: React.ReactNode;
  label: string;
  title: string;
  actions?: React.ReactNode;
  onDismiss: () => void;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  children: React.ReactNode;
}

export default function FloatingPanel(props: FloatingPanelProps) {
  const { character, label, title, actions, children } = props;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  return (
    <PopoverPrimitive.Root
      open={props.isOpen}
      onOpenChange={(isOpen, { reason, cancel }) => {
        if (reason === "outside-press" || reason === "focus-out")
          return cancel();
        props.onOpenChange(isOpen);
        if (!isOpen) triggerRef.current?.focus();
      }}
    >
      <div className="sticky bottom-4 z-30 mr-4 mb-4 shrink-0 self-end md:mr-6">
        <PopoverTrigger
          ref={triggerRef}
          className="relative block h-24 w-fit rounded-2xl ring-ring/50 transition-[translate,scale,opacity] duration-200 data-popup-open:opacity-0 outline-none focus-visible:ring-4 motion-safe:hover:-translate-y-1 motion-safe:active:scale-95 [&>img]:h-full [&>img]:w-auto md:h-28"
        >
          <span className="absolute right-full bottom-2/3 rounded-2xl rounded-br-sm bg-white px-3 py-1.5 text-sm font-medium whitespace-nowrap text-black shadow-md ring-1 ring-border max-sm:pointer-events-none max-sm:animate-out max-sm:delay-[6s] max-sm:duration-300 max-sm:fill-mode-forwards max-sm:fade-out-0">
            {label}
          </span>
          {character}
        </PopoverTrigger>
        {!props.isOpen && (
          <Button
            variant="secondary"
            size="icon-xs"
            aria-label={`Sembunyikan ${title}`}
            title={`Sembunyikan ${title}`}
            onClick={props.onDismiss}
            className="absolute -top-4 -right-3 shadow-md"
          >
            <Icons.close aria-hidden />
          </Button>
        )}
      </div>
      <PopoverContent
        side="top"
        initialFocus={closeRef}
        align="end"
        sideOffset={({ anchor }) => -anchor.height}
        collisionAvoidance={{ side: "none", fallbackAxisSide: "none" }}
        className="**:data-[slot=empty-icon]:hidden h-[min(32rem,var(--available-height))] w-[calc(100vw-2rem)] gap-3 overflow-hidden rounded-3xl text-base shadow-xl sm:w-[22rem]"
      >
        <div className="flex items-center gap-1">
          <PopoverTitle className="mr-auto text-lg font-semibold">
            {title}
          </PopoverTitle>
          {actions}
          <PopoverPrimitive.Close
            ref={closeRef}
            render={<Button variant="ghost" size="icon" aria-label="Tutup" />}
          >
            <Icons.close aria-hidden />
          </PopoverPrimitive.Close>
        </div>
        {children}
      </PopoverContent>
    </PopoverPrimitive.Root>
  );
}
