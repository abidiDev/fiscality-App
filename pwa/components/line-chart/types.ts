export interface LineDataPoint {
  year: number;
  rate: number;
}

export interface LineChartData {
  region: string;
  values: LineDataPoint[];
}

export interface LineChartInput {
  taxType: string;
  startYear: number;
  endYear: number;
}

export interface LineChartProps {
  data: LineChartData[];
}

export interface HoveredPoint extends LineDataPoint {
  region: string;
} 