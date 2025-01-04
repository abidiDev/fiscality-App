import { TaxTypes } from "@/constants";

export interface DonutDataPoint {
  region: string;
  percentage: number;
}

export interface DonutChartProps {
  data: DonutDataPoint[];
}

export interface ChartControlsProps {
  taxType: TaxTypes;
  year: number;
  years: number[];
  onTaxTypeChange: (value: TaxTypes) => void;
  onYearChange: (value: number) => void;
} 