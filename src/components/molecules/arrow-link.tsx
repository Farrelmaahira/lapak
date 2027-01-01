import Link from "next/link";
import Icons from "@/components/icons";
import buttonVariants from "@/components/ui/button/button-variants";
import cn from "@/lib/cn";

interface ArrowLinkProps {
  href: string;
  variant?: "default" | "secondary";
  size?: "default" | "lg";
  className?: string;
  children: React.ReactNode;
}

export default function ArrowLink({ href, variant, size, className, children }: ArrowLinkProps) {
  return (
    <Link href={href} className={cn(buttonVariants({ variant, size }), className)}>
      {children}
      <Icons.chevronRight
        className="transition-transform duration-300 ease-out group-hover/button:translate-x-1 group-focus-visible/button:translate-x-1"
        aria-hidden
      />
    </Link>
  );
}
