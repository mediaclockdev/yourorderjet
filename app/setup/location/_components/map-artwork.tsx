import Image from "next/image";

// All positions are in the Figma map's own units. The artwork (public/map.svg) covers this box:
export const art = { x: -472.59, y: -160, width: 1873.17, height: 1280 };

const labels = [
  { text: "Flagstaff Gardens", x: -5.638, y: 239.5 },
  { text: "Fitzroy Gardens", x: 869.597, y: 177.5 },
  { text: "Docklands", x: 247.387, y: 391.7 },
  { text: "Parkes Road", x: 344.414, y: 494, className: "text-[14.05px] font-medium" },
  { text: "Royal Botanic Gardens", x: 809.492, y: 672.7 },
  { text: "Yarra River", x: 99.273, y: 825.3, className: "text-[14.05px] font-medium italic", color: "#4b6f80" },
  { text: "Melbourne CBD", x: 580.169, y: 552.1, className: "text-[17.56px] font-bold", color: "#1f3300" },
];
const routes = [
  { text: "M2", x: 83.512, y: 228.293 },
  { text: "M1", x: 627.902, y: 450.732 },
  { text: "30", x: 259.122, y: 649.756 },
];

/** The drawn map with its labels and the delivery area around the pin. */
export function MapArtwork({ pin, satellite }: { pin: { x: number; y: number }; satellite: boolean }) {
  return (
    <>
      <Image
        src="/map.svg"
        alt=""
        fill
        loading="eager"
        className={satellite ? "[filter:brightness(.5)_contrast(4.5)_sepia(.25)_brightness(.65)_hue-rotate(35deg)_saturate(1.4)]" : ""}
      />
      <svg
        role="img"
        aria-label="Map of central Melbourne with your pickup and delivery area"
        viewBox={`${art.x} ${art.y} ${art.width} ${art.height}`}
        textAnchor="middle"
        className="absolute inset-0 size-full select-none"
      >
        {routes.map(({ text, x, y }) => (
          <g key={text} transform={`translate(${x} ${y})`} className="font-mono text-[12.88px] font-bold">
            <rect width="44.488" height="23.415" rx="4.683" className="fill-leaf" />
            <text x="22.244" y="16.4" fill="white">
              {text}
            </text>
          </g>
        ))}
        {labels.map(({ text, x, y, className = "text-[15.22px] font-semibold", color = "#59413a" }) => (
          <text key={text} x={x} y={y} className={className} fill={satellite ? "white" : color}>
            {text}
          </text>
        ))}
        <g transform={`translate(${pin.x} ${pin.y})`} className={satellite ? "text-leaf-soft" : "text-leaf"}>
          <circle r="216.585" fill="currentColor" fillOpacity=".18" stroke="currentColor" strokeOpacity=".5" strokeWidth="2.341" />
          <circle r="99.512" fill="currentColor" fillOpacity=".08" />
        </g>
      </svg>
    </>
  );
}
