import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { HoveredPoint } from "./types";
import { LineChartData } from "./types";

interface ChartTooltipProps {
  data: LineChartData[];
  hoveredPoint: HoveredPoint | null;
  startYear: number;
  endYear: number;
}

export function ChartTooltip({ 
  data, 
  hoveredPoint, 
  startYear, 
  endYear,
}: ChartTooltipProps) {
  
  const sanitizeSelector = (str: string) => {
    return str.replace(/[^a-z0-9]/gi, '-').toLowerCase();
  };

  return (
    <TooltipProvider>
    {data.flatMap(region =>
      region.values
        .filter(value => value.year >= startYear && value.year <= endYear )
        .map(value => (
          <Tooltip 
            key={`${sanitizeSelector(region.region)}-${value.year}}`} 
            open={hoveredPoint?.region === region.region && hoveredPoint?.year === value.year}
          >
            <TooltipTrigger asChild>
              <div
                className="absolute w-4 h-4"
                style={{
                  left: `${((value.year - startYear) / (endYear - startYear)) * 540 + 40}px`,
                  top: `${(28 - value.rate) / 4 * 360 + 20}px`,
                  transform: 'translate(-50%, -50%)',
                  pointerEvents: 'none'
                }}
              />
            </TooltipTrigger>
            <TooltipContent side="top">
              <div className="p-2 space-y-1">
                <div className="font-bold">{region.region}</div>
                <div>Année: {value.year}</div>
                <div>Taux: {value.rate.toFixed(2)}%</div>
              </div>
            </TooltipContent>
          </Tooltip>
        ))
    )}
  </TooltipProvider>
  );
} 