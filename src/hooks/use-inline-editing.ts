import { useEffect, useRef } from "react";
import useOpenState from "@/hooks/use-open-state";

export default function useInlineEditing() {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wasEditing = useRef(false);
  const [isEditing, setIsEditing] = useOpenState();

  useEffect(() => {
    if (wasEditing.current && !isEditing) buttonRef.current?.focus();
    wasEditing.current = isEditing;
  }, [isEditing]);

  return {
    isEditing,
    start: () => setIsEditing(true),
    stop: () => setIsEditing(false),
    buttonRef,
  };
}
