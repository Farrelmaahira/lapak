"use client";

import * as React from "react";
import Button from "@/components/ui/button/button";
import type { InfobarData } from "@/components/ui/infobar/infobar-types";
import useInfobar from "@/components/ui/infobar/use-infobar";
import cn from "@/lib/cn";
import Icons from "@/components/icons";

interface InfoButtonProps extends Omit<React.ComponentProps<typeof Button>, "content"> {
  content: InfobarData;
  variant?: "default" | "ghost" | "outline" | "secondary" | "destructive" | "link";
  size?: "default" | "sm" | "lg" | "icon";
}

export default function InfoButton({
  content,
  className,
  variant = "ghost",
  size = "icon",
  ...props
}: InfoButtonProps) {
  const { setContent, setOpen } = useInfobar();

  const onMount = React.useEffectEvent(() => setContent(content));

  React.useEffect(() => {
    onMount();
  }, []);

  const handleClick: React.ComponentProps<typeof Button>["onClick"] = (e) => {
    setContent(content);
    setOpen(true);
    props.onClick?.(e);
  };

  return (
    <Button
      variant={variant}
      size={size}
      className={cn("shrink-0", className)}
      onClick={handleClick}
      aria-label="Show information"
      {...props}
    >
      <Icons.info className="h-4 w-4" />
      <span className="sr-only">Show information</span>
    </Button>
  );
}
