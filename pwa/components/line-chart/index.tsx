"use client";

import { useRef, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { useLineChart } from "@/hooks/useLineChart";
import { ChartControls } from "./chart-controls";
import type { HoveredPoint, LineChartData } from "./types";
import { TaxTypes } from "@/constants";
import { taxTypesArray } from "@/constants";
import { ChartTooltip } from "./chart-tooltip";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";


export function getMinRate(data: LineChartData[]): number {
  return Math.min(...data.flatMap((region) => region.values.map((point) => point.rate)));
}

export function getMaxRate(data: LineChartData[]): number {
  return Math.max(...data.flatMap((region) => region.values.map((point) => point.rate)));
}

function LineChart() {
  const svgRef = useRef<SVGSVGElement>(null) as React.RefObject<SVGSVGElement>;
  const [hoveredPoint, setHoveredPoint] = useState<HoveredPoint | null>(null);
  const [taxType, setTaxType] = useState<TaxTypes>(taxTypesArray[0]);
  const [startYear, setStartYear] = useState<number>(2014);
  const [endYear, setEndYear] = useState<number>(2022);

  const { data = [], isLoading } = useQuery<LineChartData[]>({
    queryKey: ["taxRates", taxType, startYear, endYear],
    queryFn: async () => {
      const taxTypeParam = taxType.toString();
      const params = new URLSearchParams({
        taxType: taxTypeParam,
        startYear: startYear.toString(),
        endYear: endYear.toString(),
      });

      const response = await fetch(
        `https://localhost:8443/api/graph1?${params.toString()}`
      );
      const result = await response.json();
      return result;
    },
    staleTime: Infinity,
    gcTime: Infinity,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });

  const years = [
    2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022,
  ];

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

  

  const minRate = Math.max(getMinRate(data) - 1, 0);
  const maxRate = Math.min(getMaxRate(data) + 1, 100);

  return (
    <Card className="w-full max-w-6xl">
      <CardHeader>
        <CardTitle className="flex items-cnter text-2xl justify-between">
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
          onTaxTypeChange={(value) => setTaxType(value as TaxTypes)}
          onStartYearChange={(value) => handleStartYearChange(value)}
          onEndYearChange={(value) => handleEndYearChange(value)}
        />
        <div className="relative" style={{ width: "1200px", height: "1000px" }}>
          {isLoading ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <Loader2 className="w-4 h-4 animate-spin" />
            </div>
          ) : (
            <>
              <svg ref={svgRef} className="w-full h-full" />
              <ChartTooltip 
                data={data} 
                hoveredPoint={hoveredPoint} 
                startYear={startYear}
                endYear={endYear}
                minRate={minRate}
                maxRate={maxRate}
              />
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default LineChart;
