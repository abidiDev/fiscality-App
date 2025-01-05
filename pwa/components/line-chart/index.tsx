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
import type { HoveredPoint, LineChartData, LineDataPoint } from "./types";
import { TaxTypes } from "@/constants";
import { taxTypesArray } from "@/constants";
import { useQuery } from "@tanstack/react-query";
import { ScrollArea } from "../ui/scroll-area";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import ChartSkeleton from "./chart-skelleton";

export function getMinRate(data: LineChartData[]): number {
  return Math.min(
    ...data.flatMap((region) => region.values.map((point) => point.rate))
  );
}

export function getMaxRate(data: LineChartData[]): number {
  return Math.max(
    ...data.flatMap((region) => region.values.map((point) => point.rate))
  );
}
export function sanitizeSelector(str: string) {
  return str.replace(/[^a-z0-9]/gi, "-").toLowerCase();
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

  const { colorScale, chartDimensions } = useLineChart({
    svgRef,
    data,
    startYear,
    endYear,
    setHoveredPoint,
  });

  const getTooltipPosition = (value: LineDataPoint) => {
    const xScale = (value.year - startYear) / (endYear - startYear);
    const yScale =
      (value.rate - Math.max(getMinRate(data) - 1, 0)) /
      (Math.min(getMaxRate(data) + 1, 100) - Math.max(getMinRate(data) - 1, 0));

    return {
      left: `${chartDimensions.margin.left + xScale * chartDimensions.width}px`,
      top: `${
        chartDimensions.margin.top + (1 - yScale) * chartDimensions.height
      }px`,
    };
  };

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
        <div className="relative" style={{ width: "1000px", height: "600px" }}>
          {isLoading ? (
            <div className="absolute inset-0 flex items-center justify-center">
              <ChartSkeleton />
            </div>
          ) : (
            <div className="flex gap-3 items-start">
              <svg ref={svgRef} className="w-full h-full" />
              <TooltipProvider>
                {data.flatMap((region) =>
                  region.values
                    .filter(
                      (value) =>
                        value.year >= startYear && value.year <= endYear
                    )
                    .map((value) => {
                      const position = getTooltipPosition(value);
                      return (
                        <Tooltip
                          key={`${sanitizeSelector(region.region)}-${
                            value.year
                          }`}
                          open={
                            hoveredPoint?.region === region.region &&
                            hoveredPoint?.year === value.year
                          }
                        >
                          <TooltipTrigger asChild>
                            <div
                              className="absolute w-4 h-4"
                              style={{
                                left: position.left,
                                top: position.top,
                                transform: "translate(-50%, -50%)",
                                pointerEvents: "none",
                              }}
                            />
                          </TooltipTrigger>
                          <TooltipContent side="top">
                            <div className="p-2 space-y-1">
                              <div className="font-bold">{region.region}</div>
                              <div>Année: {value.year}</div>
                              <div>Taux: {value.rate.toFixed(2)}%</div>
                            </div>
                          </TooltipContent>
                        </Tooltip>
                      );
                    })
                )}
              </TooltipProvider>
              <ScrollArea className="h-[540px] w-[250px] rounded-md mt-9 border">
                <div className="p-4">
                  {data.map((region) => (
                    <div
                      key={region.region}
                      className={`flex items-center gap-2 py-1 transition-opacity ${
                        hoveredPoint && hoveredPoint.region !== region.region
                          ? "opacity-50"
                          : "opacity-100"
                      }`}
                      onMouseEnter={() =>
                        setHoveredPoint({
                          region: region.region,
                          year: hoveredPoint?.year ?? 0,
                          rate: hoveredPoint?.rate ?? 0,
                        })
                      }
                      onMouseLeave={() => setHoveredPoint(null)}
                    >
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: colorScale(region.region) }}
                      />
                      <span className="text-sm">{region.region}</span>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default LineChart;
