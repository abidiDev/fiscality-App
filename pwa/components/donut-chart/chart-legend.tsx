import { FranceRegions, FranceRegionsColors } from "@/constants";
import { DonutDataPoint } from "./types";

interface ChartLegendProps {
  data: DonutDataPoint[];
  hoveredRegion: string | null;
}

export function ChartLegend({ data, hoveredRegion }: ChartLegendProps) {
  return (
    <div className="absolute right-0 top-1/2 -translate-y-1/2 space-y-2 pr-4">
      {data.map((item) => (
        <div
          key={item.region}
          className={`flex items-center gap-2 transition-opacity ${
            hoveredRegion && hoveredRegion !== item.region
              ? "opacity-50"
              : "opacity-100"
          }`}
        >
          <div
            className="w-3 h-3 rounded-full"
            style={{
              backgroundColor: FranceRegionsColors[item.region as FranceRegions],
            }}
          />
          <span className="text-sm">{item.region}</span>
        </div>
      ))}
    </div>
  );
} 