import { useSyncExternalStore } from "react";

export default function useDismissed(name: string, period: string) {
  const key = `lapak:tutup:${name}`;
  const isDismissed = useSyncExternalStore(
    (onChange) => {
      window.addEventListener("storage", onChange);
      return () => window.removeEventListener("storage", onChange);
    },
    () => localStorage.getItem(key) === period,
    () => true,
  );
  const dismiss = () => {
    localStorage.setItem(key, period);
    window.dispatchEvent(new StorageEvent("storage"));
  };
  return { isDismissed, dismiss };
}
