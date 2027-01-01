import type { InfobarData } from "@/components/ui/infobar/infobar-types";
import InfoButton from "@/components/ui/info-button/info-button";

interface HeadingProps {
  title: string;
  description: string;
  infoContent?: InfobarData;
}

export default function Heading({ title, description, infoContent }: HeadingProps) {
  return (
    <div>
      <div className="flex items-center gap-2">
        <h1 className="text-4xl font-semibold tracking-tight">{title}</h1>
        {infoContent && (
          <div className="pt-1">
            <InfoButton content={infoContent} />
          </div>
        )}
      </div>
      <p className="text-muted-foreground mt-1 text-base">{description}</p>
    </div>
  );
}
