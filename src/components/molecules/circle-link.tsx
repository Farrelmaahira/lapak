import Link from "next/link";
import Icons from "@/components/icons";
import cn from "@/lib/cn";

const TONES = {
  black: ["bg-primary text-primary-foreground", "bg-chart-1 text-black"],
  blackOnAmber: ["bg-primary text-primary-foreground", "bg-card text-black"],
  amber: ["bg-chart-1 text-black", "bg-card text-black"],
};

interface CircleLinkProps {
  href: string;
  tone?: keyof typeof TONES;
  className?: string;
  children: React.ReactNode;
}

/** Ajakan utama: tombol pil dengan lingkaran panah yang menumpuk di ujungnya. */
export default function CircleLink({
  href,
  tone = "black",
  className,
  children,
}: CircleLinkProps) {
  const [pill, circle] = TONES[tone];
  return (
    <Link
      href={href}
      className={cn(
        "group/cta inline-flex items-center self-start rounded-full text-lg font-medium outline-none focus-visible:ring-4 focus-visible:ring-current",
        className,
      )}
    >
      <span
        className={cn("flex h-14 items-center rounded-full pr-10 pl-7", pill)}
      >
        {children}
      </span>
      <span
        className={cn(
          "-ml-6 grid size-14 place-items-center rounded-full transition-transform duration-500 ease-out group-hover/cta:translate-x-2 group-focus-visible/cta:translate-x-2 group-active/cta:translate-x-0",
          circle,
        )}
      >
        <Icons.send
          aria-hidden
          className="size-6 rotate-45 transition-transform duration-500 ease-out group-hover/cta:rotate-90 group-focus-visible/cta:rotate-90"
        />
      </span>
    </Link>
  );
}
