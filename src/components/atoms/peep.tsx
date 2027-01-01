import Image from "next/image";

const SIZES = {
  cook: [170, 267],
  customer: [166, 243],
  guide: [309, 652],
  "owner-reviewing": [170, 245],
  "owner-selling": [168, 241],
  "owner-standing": [303, 680],
  reading: [164, 235],
  shrugging: [228, 243],
  worried: [158, 244],
};

export type PeepName = keyof typeof SIZES;

interface PeepProps {
  name: PeepName;
  alt?: string;
  className?: string;
  loading?: "eager" | "lazy";
}

export default function Peep({ name, alt = "", className, loading }: PeepProps) {
  const [width, height] = SIZES[name];
  return (
    <Image
      src={`/peeps/${name}.svg`}
      width={width}
      height={height}
      alt={alt}
      loading={loading}
      className={className}
    />
  );
}
