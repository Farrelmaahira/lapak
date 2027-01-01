"use client";

import cn from "@/lib/cn";
import InfobarDesktop from "./infobar-desktop";
import InfobarMobile from "./infobar-mobile";
import { type InfobarProps } from "./infobar-types";
import useInfobar from "./use-infobar";

export default function Infobar(props: InfobarProps) {
  const { isMobile } = useInfobar();

  if (props.collapsible === "none") {
    const { side: _side, variant: _variant, collapsible: _collapsible, className, ...rest } = props;
    return (
      <div
        data-slot="infobar"
        className={cn(
          "bg-sidebar text-sidebar-foreground flex h-full w-(--infobar-width) flex-col",
          className,
        )}
        {...rest}
      />
    );
  }

  return isMobile ? <InfobarMobile {...props} /> : <InfobarDesktop {...props} />;
}
