import Link from "next/link";

interface TextLinkProps {
  href: string;
  children: React.ReactNode;
}

export default function TextLink({ href, children }: TextLinkProps) {
  return (
    <Link
      href={href}
      className="rounded-sm font-semibold underline decoration-2 underline-offset-4 outline-none hover:decoration-chart-2 focus-visible:ring-3 focus-visible:ring-black"
    >
      {children}
    </Link>
  );
}
