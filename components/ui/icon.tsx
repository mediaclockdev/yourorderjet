import Image from "next/image";

/** A decorative icon from public/icons. Give the control around it an accessible name. */
export function Icon({
  name,
  width = 16,
  height = 24,
  className = "",
}: {
  name: string;
  width?: number;
  height?: number;
  className?: string;
}) {
  return (
    <Image src={`/icons/${name}.svg`} alt="" width={width} height={height} className={`shrink-0 ${className}`} />
  );
}
