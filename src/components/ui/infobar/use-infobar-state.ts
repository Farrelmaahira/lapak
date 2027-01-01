"use client";

import * as React from "react";
import useIsMobile from "@/hooks/use-is-mobile";
import { type InfobarContextProps } from "./infobar-types";
import useInfobarContent from "./use-infobar-content";

const INFOBAR_KEYBOARD_SHORTCUT = "i";

interface UseInfobarStateOptions {
  defaultOpen: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export default function useInfobarState({
  defaultOpen,
  open: openProp,
  onOpenChange: setOpenProp,
}: UseInfobarStateOptions): InfobarContextProps {
  const isMobile = useIsMobile();
  const [openMobile, setOpenMobile] = React.useState(false);

  const [_open, _setOpen] = React.useState(defaultOpen);
  const open = openProp ?? _open;
  const setOpen = React.useCallback(
    (value: boolean | ((value: boolean) => boolean)) => {
      const openState = typeof value === "function" ? value(open) : value;

      if (isMobile) {
        setOpenMobile(openState);
      }

      if (setOpenProp) {
        setOpenProp(openState);
      } else {
        _setOpen(openState);
      }
    },
    [setOpenProp, open, isMobile],
  );

  const toggleInfobar = React.useCallback(() => {
    setOpen((open) => !open);
  }, [setOpen]);

  React.useEffect(() => {
    if (isMobile) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOpenMobile(open);
    } else {
      setOpen(openMobile);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMobile]);

  React.useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === INFOBAR_KEYBOARD_SHORTCUT && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        toggleInfobar();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [toggleInfobar]);

  const contentState = useInfobarContent(() => setOpen(false));

  const state = open ? "expanded" : "collapsed";

  return {
    state,
    open,
    setOpen,
    isMobile,
    openMobile,
    setOpenMobile,
    toggleInfobar,
    ...contentState,
  };
}
