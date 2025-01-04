"use client";

import { useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { FranceDepartments, TaxTypes } from "@/constants";
import { ChartControls } from "./chart-controls";
import { ChartTooltip } from "./chart-tooltip";
import { useScatterPlot } from "@/hooks/useScatterPlot";
import type { ScatterPlotProps } from "./types";

export function ScatterPlot({ data }: ScatterPlotProps) {
  const svgRef = useRef<SVGSVGElement>(null) as React.RefObject<SVGSVGElement>;
  const [selectedCommune, setSelectedCommune] = useState<string | null>(null);
  const [hoveredCommune, setHoveredCommune] = useState<string | null>(null);
  const [department, setDepartment] = useState<FranceDepartments>(FranceDepartments.AIN);
  const [taxType, setTaxType] = useState<TaxTypes>(TaxTypes.TFPB);
  const [year, setYear] = useState<number>(2020);

  const years = Array.from(
    { length: new Date().getFullYear() - 2018 + 1 },
    (_, i) => 2018 + i
  );

  useScatterPlot({
    svgRef,
    data,
    selectedCommune,
    setHoveredCommune,
    setSelectedCommune,
  });

  return (
    <Card className="w-full max-w-3xl">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Relation entre le taux d'imposition et le volume collecté
        </CardTitle>
        <CardDescription>
          Visualisation de la relation entre le taux d'imposition et le volume collecté pour différentes communes
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartControls
          department={department}
          taxType={taxType}
          year={year}
          years={years}
          onDepartmentChange={setDepartment}
          onTaxTypeChange={setTaxType}
          onYearChange={setYear}
        />
        <div className="relative" style={{ width: "600px", height: "400px" }}>
          <svg ref={svgRef} className="w-full h-full" />
          <ChartTooltip data={data} hoveredCommune={hoveredCommune} />
        </div>
      </CardContent>
    </Card>
  );
}
