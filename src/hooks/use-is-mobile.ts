import * as React from "react";
import subscribeMobile, { MOBILE_QUERY } from "./subscribe-mobile";

export default function useIsMobile() {
  return React.useSyncExternalStore(
    subscribeMobile,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false,
  );
}
