import Image from "next/image";

/**
 * A decorative icon from public/icons. Give the control around it an accessible name.
 * With `tint` it takes the text colour around it instead of the colour saved in the file.
 */
export function Icon({
  name,
  width = 16,
  height = 24,
  tint = false,
  className = "",
}: {
  name: string;
  width?: number;
  height?: number;
  tint?: boolean;
  className?: string;
}) {
  const src = `/icons/${name}.svg`;
  if (tint) {
    return (
      <span
        aria-hidden
        className={`shrink-0 bg-current ${className}`}
        style={{ width, height, mask: `url(${src}) center / contain no-repeat` }}
      />
    );
  }
  return <Image src={src} alt="" width={width} height={height} className={`shrink-0 ${className}`} />;
}
