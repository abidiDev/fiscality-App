"use client";

import { useMemo, useRef, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { useLineChart } from "@/hooks/useLineChart";
import { ChartControls } from "./chart-controls";
import { ChartTooltip } from "./chart-tooltip";
import type { LineChartProps, HoveredPoint } from "./types";

function LineChart({ data }: LineChartProps) {
  const svgRef = useRef<SVGSVGElement>(null) as React.RefObject<SVGSVGElement>;
  const [hoveredPoint, setHoveredPoint] = useState<HoveredPoint | null>(null);
  const [taxType, setTaxType] = useState<string>("CFE");
  const [startYear, setStartYear] = useState<number>(2020);
  const [endYear, setEndYear] = useState<number>(2022);
  
  const years = useMemo(() => {
    const allYears = data.flatMap(region => 
      region.values.map(value => value.year)
    );
    return Array.from(new Set(allYears)).sort((a, b) => a - b);
  }, [data]);

  const handleStartYearChange = (value: string) => {
    const newStartYear = Number(value);
    setStartYear(newStartYear);
    if (newStartYear > endYear) {
      setEndYear(newStartYear);
    }
  };

  const handleEndYearChange = (value: string) => {
    const newEndYear = Number(value);
    setEndYear(newEndYear);
    if (newEndYear < startYear) {
      setStartYear(newEndYear);
    }
  };

  useLineChart({ svgRef, data, startYear, endYear, setHoveredPoint });

  return (
    <Card className="w-full max-w-3xl">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Taux d'imposition moyen par région
        </CardTitle>
        <CardDescription>
          Évolution du taux d&apos;imposition moyen par région sur trois ans
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartControls
          taxType={taxType}
          startYear={startYear}
          endYear={endYear}
          years={years}
          onTaxTypeChange={setTaxType}
          onStartYearChange={handleStartYearChange}
          onEndYearChange={handleEndYearChange}
        />
        <div className="relative" style={{ width: "600px", height: "400px" }}>
          <svg ref={svgRef} className="w-full h-full" />
          <ChartTooltip data={data} hoveredPoint={hoveredPoint} />
        </div>
      </CardContent>
    </Card>
  );
}

export default LineChart; 