import Image from "next/image";

const SIZES = {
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
