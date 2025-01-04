export interface ScatterDataPoint {
  commune: string;
  rate: number;
  volume: number;
}

export interface ScatterPlotProps {
  data: ScatterDataPoint[];
}

export interface HoveredPoint extends ScatterDataPoint {
  x: number;
  y: number;
}

export interface UseScatterPlotProps {
  svgRef: React.RefObject<SVGSVGElement>;
  data: ScatterDataPoint[];
  selectedCommune: string | null;
  setHoveredCommune: (commune: string | null) => void;
  setSelectedCommune: React.Dispatch<React.SetStateAction<string | null>>;
}
