import { FranceDepartments, TaxTypes, taxTypesArray } from "@/constants";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

interface ChartControlsProps {
  department: FranceDepartments;
  taxType: TaxTypes;
  year: number;
  years: number[];
  onDepartmentChange: (value: FranceDepartments) => void;
  onTaxTypeChange: (value: TaxTypes) => void;
  onYearChange: (value: number) => void;
}

export function ChartControls({
  department,
  taxType,
  year,
  years,
  onDepartmentChange,
  onTaxTypeChange,
  onYearChange,
}: ChartControlsProps) {
  return (
    <div className="grid grid-cols-3 gap-4 mb-4">
      <div className="space-y-2">
        <Label htmlFor="department">Département</Label>
        <Select value={department} onValueChange={onDepartmentChange}>
          <SelectTrigger id="department" className="w-[180px]">
            <SelectValue placeholder="Département" />
          </SelectTrigger>
          <SelectContent>
            {Object.values(FranceDepartments).map((type) => (
              <SelectItem key={type} value={type}>{type}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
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
        <Label htmlFor="year">Année</Label>
        <Select value={year.toString()} onValueChange={(value) => onYearChange(Number(value))}>
          <SelectTrigger id="year" className="w-[180px]">
            <SelectValue placeholder="Année" />
          </SelectTrigger>
          <SelectContent>
            {years.map((y) => (
              <SelectItem key={y} value={y.toString()}>{y}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
} 