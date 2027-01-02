import { useLayoutEffect, useState } from "react";

export default function useOpenState() {
  const [isOpen, setIsOpen] = useState(false);
  useLayoutEffect(() => () => setIsOpen(false), []);
  return [isOpen, setIsOpen] as const;
}
