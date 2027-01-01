import Link from "next/link";
import buttonVariants from "@/components/ui/button/button-variants";
import cn from "@/lib/cn";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
}

// Gulirannya dipegang Lenis. Link tetap perlu supaya tombol Back tercatat di router.
export default function NavLink({ href, children }: NavLinkProps) {
  return (
    <Link
      href={href}
      scroll={!href.includes("#")}
      className={cn(buttonVariants({ variant: "ghost" }), "hover:bg-foreground/6")}
    >
      <span className="transition-transform duration-300 ease-out group-hover/button:-translate-y-0.5">
        {children}
      </span>
    </Link>
  );
}
