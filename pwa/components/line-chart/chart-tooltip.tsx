import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { HoveredPoint } from "./types";
import { LineChartData } from "./types";

interface ChartTooltipProps {
  data: LineChartData[];
  hoveredPoint: HoveredPoint | null;
}

export function ChartTooltip({ data, hoveredPoint }: ChartTooltipProps) {
  return (
    <TooltipProvider>
      {data.flatMap((region) =>
        region.values.map((value) => (
          <Tooltip
            key={`${region.region}-${value.year}`}
            open={
              hoveredPoint?.region === region.region &&
              hoveredPoint?.year === value.year
            }
          >
            <TooltipTrigger asChild>
              <div
                className="absolute w-4 h-4"
                style={{
                  left: `${((value.year - 2020) / 2) * 420 + 60}px`,
                  top: `${((28 - value.rate) / 4) * 320 + 40}px`,
                  transform: "translate(-50%, -50%)",
                  pointerEvents: "none",
                }}
              />
            </TooltipTrigger>
            <TooltipContent side="top">
              <div className="p-2 space-y-1">
                <div className="font-bold">{region.region}</div>
                <div>Année: {value.year}</div>
                <div>Taux: {value.rate}%</div>
              </div>
            </TooltipContent>
          </Tooltip>
        ))
      )}
    </TooltipProvider>
  );
} 