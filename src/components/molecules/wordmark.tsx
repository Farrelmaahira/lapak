import Link from "next/link";
import LogoMark from "@/components/atoms/logo-mark";

interface WordmarkProps {
  onClick?: () => void;
}

export default function Wordmark({ onClick }: WordmarkProps) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="LAPAK, ke halaman utama"
      className="group/wordmark inline-flex h-11 items-center gap-2 rounded-lg text-lg font-semibold outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      <LogoMark className="size-7 transition-transform duration-300 ease-out group-hover/wordmark:-translate-y-0.5 group-hover/wordmark:-rotate-6" />
      lapak
    </Link>
  );
}
