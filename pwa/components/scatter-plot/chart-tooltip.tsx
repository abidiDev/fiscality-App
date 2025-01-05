import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { ScatterDataPoint } from "./types";
import * as d3 from "d3";

interface ChartTooltipProps {
  data: ScatterDataPoint[];
  hoveredCommune: string | null;
}

export function ChartTooltip({ data, hoveredCommune }: ChartTooltipProps) {
  return (
    <TooltipProvider>
      {data.map((item) => (
        <Tooltip key={item.commune} open={hoveredCommune === item.commune}>
          <TooltipTrigger asChild>
            <div
              className="absolute w-4 h-4"
              style={{
                left: `${((item.rate - (d3.min(data, (d) => d.rate * 0.95) || 0)) /
                  ((d3.max(data, (d) => d.rate * 1.05) || 0) -
                    (d3.min(data, (d) => d.rate * 0.95) || 0))) *
                  (1000 - 120) +
                  60}px`,
                top: `${(1 - item.vol / ((d3.max(data, (d) => d.vol * 1.1) || 1))) *
                  (800 - 80) +
                  40}px`,
                transform: "translate(-50%, -50%)",
                pointerEvents: "none",
              }}
            />
          </TooltipTrigger>
          <TooltipContent side="top">
            <div className="p-2 space-y-1">
              <div className="font-bold">{item.commune}</div>
              <div>Taux d'imposition: {item.rate}%</div>
              <div>Volume collecté: {item.vol.toLocaleString("fr-FR")} €</div>
            </div>
          </TooltipContent>
        </Tooltip>
      ))}
    </TooltipProvider>
  );
} 