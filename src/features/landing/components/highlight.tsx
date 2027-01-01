import cn from "@/lib/cn";

interface HighlightProps {
  /** Warna bidang dan hurufnya. */
  className: string;
  children: React.ReactNode;
}

export default function Highlight({ className, children }: HighlightProps) {
  return (
    <span
      className={cn(
        "relative isolate inline-block px-[0.14em] whitespace-nowrap",
        className,
      )}
    >
      <span
        aria-hidden
        data-highlight
        className="absolute inset-x-0 top-[0.06em] -bottom-[0.06em] -z-10 rounded-[0.22em] bg-(--block)"
      />
      {children}
    </span>
  );
}
