import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { HoveredPoint } from "./types";
import { LineChartData } from "./types";

interface ChartTooltipProps {
  data: LineChartData[];
  hoveredPoint: HoveredPoint | null;
  startYear: number;
  endYear: number;
  minRate: number;
  maxRate: number;
}

export function ChartTooltip({ 
  data, 
  hoveredPoint, 
  startYear, 
  endYear,
  minRate,
  maxRate 
}: ChartTooltipProps) {
  return (
    <TooltipProvider>
      {data.map((region) =>
        region.values.map((value) => (
          <Tooltip
            key={`${region.region}-${value.year}`}
            open={
              hoveredPoint?.region === String(region.region) &&
              hoveredPoint?.year === value.year
            }
          >
            <TooltipTrigger asChild>
              <div
                className="absolute w-4 h-4"
                style={{
                  left: `${((value.year - startYear) / (endYear - startYear)) * 820 + 60}px`,
                  top: `${(1 - (value.rate - minRate) / (maxRate - minRate)) * 520 + 40}px`,
                  transform: "translate(-50%, -50%)",
                  pointerEvents: "none",
                }}
              />
            </TooltipTrigger>
            <TooltipContent side="top">
              <div className="p-2 space-y-1">
                <div className="font-bold">{String(region.region)}</div>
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