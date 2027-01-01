import Icons from "@/components/icons";
import cn from "@/lib/cn";
import type { Feature } from "../types";

interface FeatureTitleProps extends Feature {
  className?: string;
  iconClassName?: string;
}

export default function FeatureTitle({
  icon,
  title,
  copy,
  className,
  iconClassName,
}: FeatureTitleProps) {
  const Icon = Icons[icon];
  return (
    <div className={cn("flex flex-col items-start", className)}>
      <span
        className={cn(
          "grid size-12 place-items-center rounded-full bg-primary text-primary-foreground",
          iconClassName,
        )}
      >
        <Icon aria-hidden className="size-6" />
      </span>
      <h3 className="mt-5 text-4xl leading-none font-semibold tracking-tight lg:text-5xl">
        {title}
      </h3>
      <p className="mt-3 text-lg lg:text-xl">{copy}</p>
    </div>
  );
}
