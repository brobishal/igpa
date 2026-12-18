import { KATHMANDU, NEPAL_PROVINCES, NEPAL_SIZE } from "@/content/nepal-map";
import { cn } from "@/lib/utils";

const [HX, HY] = KATHMANDU;

export function NepalMap() {
  return (
    <svg
      viewBox={`-20 -20 ${NEPAL_SIZE.width + 40} ${NEPAL_SIZE.height + 60}`}
      className="hero-fade h-auto w-full overflow-visible"
      role="img"
      aria-label="Map of Nepal showing its seven provinces and Kathmandu"
    >
      <g className="stroke-maroon/30" strokeWidth="2" strokeLinejoin="round">
        {NEPAL_PROVINCES.map((province) => (
          <path key={province.name} d={province.d} className={cn(province.worked ? "fill-blush" : "fill-paper")} />
        ))}
      </g>

      <circle cx={HX} cy={HY} r="14" strokeWidth="5" className="fill-maroon stroke-white" />

      <g className="max-sm:hidden" textAnchor="middle">
        {NEPAL_PROVINCES.map(({ name, label: [x, y] }) => (
          <text key={name} x={x} y={y} className="fill-ink text-[32px] font-medium">{name}</text>
        ))}
        <text x={HX + 24} y={HY + 8} textAnchor="start" className="fill-maroon text-[30px] font-bold">Kathmandu</text>
      </g>
    </svg>
  );
}
