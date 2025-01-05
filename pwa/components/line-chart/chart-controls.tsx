import { taxTypesArray, TaxTypes } from "@/constants";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

interface ChartControlsProps {
  taxType: TaxTypes;
  startYear: number;
  endYear: number;
  years: number[];
  onTaxTypeChange: (value: TaxTypes) => void;
  onStartYearChange: (value: string) => void;
  onEndYearChange: (value: string) => void;
}

export function ChartControls({
  taxType,
  startYear,
  endYear,
  years,
  onTaxTypeChange,
  onStartYearChange,
  onEndYearChange,
}: ChartControlsProps) {
  return (
    <div className="grid grid-cols-3 gap-4 mb-4">
      <div className="space-y-2">
        <Label htmlFor="tax-type">Type d'impôt</Label>
        <Select value={taxType} onValueChange={onTaxTypeChange}>
          <SelectTrigger id="tax-type" className="w-[180px]">
            <SelectValue placeholder="Type d'impôt" />
          </SelectTrigger>
          <SelectContent>
            {taxTypesArray.map((type) => (
              <SelectItem key={type} value={type}>{type}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="start-year">Année de début</Label>
        <Select value={startYear.toString()} onValueChange={onStartYearChange}>
          <SelectTrigger id="start-year" className="w-[180px] ">
            <SelectValue placeholder="Année de début"/>
          </SelectTrigger>
          <SelectContent>
            {years.map((year) => (
              <SelectItem key={year} value={year.toString()} disabled={year > endYear}>
                {year}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="space-y-2">
        <Label htmlFor="end-year">Année de fin</Label>
        <Select value={endYear.toString()} onValueChange={onEndYearChange}>
          <SelectTrigger id="end-year" className="w-[180px]">
            <SelectValue placeholder="Année de fin" />
          </SelectTrigger>
          <SelectContent>
            {years.map((year) => (
              <SelectItem key={year} value={year.toString()} disabled={year < startYear}>
                {year}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
} 