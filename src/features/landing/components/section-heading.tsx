import cn from "@/lib/cn";

interface SectionHeadingProps {
  id: string;
  title: React.ReactNode;
  className?: string;
}

export default function SectionHeading({
  id,
  title,
  className,
}: SectionHeadingProps) {
  return (
    <h2
      id={id}
      data-split
      className={cn("text-display-md text-balance", className)}
    >
      {title}
    </h2>
  );
}
