"use client";

import Link from "next/link";

interface SkipLinkProps {
  targetId: string;
}

export default function SkipLink({ targetId }: SkipLinkProps) {
  return (
    <Link
      href={`#${targetId}`}
      onNavigate={() => document.getElementById(targetId)?.focus()}
      className="sr-only rounded-md bg-background px-3 py-2 text-sm font-medium ring-ring focus:not-sr-only focus:fixed focus:start-2 focus:top-2 focus:z-50 focus:ring-2"
    >
      Lewati ke isi halaman
    </Link>
  );
}
