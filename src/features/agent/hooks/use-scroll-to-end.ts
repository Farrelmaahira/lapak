import { useMessageScroller } from "@shadcn/react/message-scroller";
import { useEffect } from "react";

export default function useScrollToEnd() {
  const { scrollToEnd } = useMessageScroller();
  useEffect(() => {
    scrollToEnd();
  }, [scrollToEnd]);
}
