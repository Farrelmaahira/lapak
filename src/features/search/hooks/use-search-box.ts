import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

/** Kotak cari: Ctrl K memfokuskan, keluar dari kotak mengosongkan. */
export default function useSearchBox() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      inputRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const open = () => setIsOpen(true);
  const close = () => {
    setIsOpen(false);
    setQuery("");
  };
  const focus = () => inputRef.current?.focus();
  const blur = () => inputRef.current?.blur();
  const visit = (href: string) => {
    blur();
    router.push(href);
  };

  return { inputRef, isOpen, query, setQuery, open, close, focus, blur, visit };
}
