"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import * as d3 from "d3";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  FranceRegions,
  FranceRegionsColors,
  TaxTypes,
  taxTypesArray,
} from "@/constants";
import { ChartControls } from "./chart-controls";
import { ChartLegend } from "./chart-legend";
import { DonutChartProps } from "./types";
import { useDonutChart } from "@/hooks/useDonutChart";

export function DonutChart({ data }: DonutChartProps) {
  const svgRef = useRef<SVGSVGElement>(null) as React.RefObject<SVGSVGElement>;
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const [taxType, setTaxType] = useState<TaxTypes>(taxTypesArray[0]);
  const [year, setYear] = useState<number>(2017);
  
  const years = useMemo(() => 
    Array.from(
      { length: new Date().getFullYear() - 2018 + 1 },
      (_, i) => 2018 + i
    ), []
  );

  useDonutChart({ svgRef, data, setHoveredRegion });

  return (
    <Card className="w-full max-w-3xl">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Impôt collecté par région
        </CardTitle>
        <CardDescription>
          Répartition de l'impôt CFE collecté par région
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartControls
          taxType={taxType}
          year={year}
          years={years}
          onTaxTypeChange={(value) => setTaxType(value as TaxTypes)}
          onYearChange={(value) => setYear(Number(value))}
        />
        <div className="relative flex justify-start" style={{ height: "400px" }}>
          <svg ref={svgRef} />
          <ChartLegend data={data} hoveredRegion={hoveredRegion} />
        </div>
      </CardContent>
    </Card>
  );
}
