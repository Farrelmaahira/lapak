"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { type InfobarData } from "./infobar-types";

export default function useInfobarContent(onPathnameChange: () => void) {
  const [content, setContent] = React.useState<InfobarData | null>(null);
  const [contentPathname, setContentPathname] = React.useState<string | null>(null);
  const [isPathnameChanging, setIsPathnameChanging] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    if (contentPathname !== null && contentPathname !== pathname) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsPathnameChanging(true);
      setContent(null);
      setContentPathname(null);
      onPathnameChange();

      const timer = setTimeout(() => {
        setIsPathnameChanging(false);
      }, 200);

      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, contentPathname]);

  const handleSetContent = React.useCallback(
    (newContent: InfobarData | null) => {
      setContent(newContent);
      setContentPathname(newContent ? pathname : null);
    },
    [pathname],
  );

  return { content, setContent: handleSetContent, isPathnameChanging };
}
