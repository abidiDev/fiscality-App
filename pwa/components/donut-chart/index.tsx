"use client";

import { Fragment, useRef, useState } from "react";
import * as d3 from "d3";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { TaxTypes, taxTypesArray } from "@/constants";
import { DonutDataPoint } from "./types";
import { useQuery } from "@tanstack/react-query";
import { useDonutChart } from "@/hooks/useDonutChart";
import { ScrollArea } from "../ui/scroll-area";
import { ChartControls } from "./chart-controls";
import ChartSkeleton from "./chart-skelleton";

export function DonutChart() {
  const svgRef = useRef<SVGSVGElement>(null) as React.RefObject<SVGSVGElement>;
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const [taxType, setTaxType] = useState<TaxTypes>(taxTypesArray[0]);
  const [year, setYear] = useState<number>(2013);

  const years = [
    2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022,
  ];

  const { data = [], isLoading } = useQuery<DonutDataPoint[]>({
    queryKey: ["taxRates", taxType, year],
    queryFn: async () => {
      const response = await fetch(
        `https://localhost:8443/api/fiscal-data/graph3?taxType=${taxType.toLowerCase()}&year=${year}`
      );
      const result = await response.json();
      return result;
    },
    staleTime: Infinity,
    gcTime: Infinity,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });

  useDonutChart({ svgRef, data, setHoveredRegion });

  return (
    <Card className="max-w-6xl w-full">
      <CardHeader>
        <CardTitle className="flex items-center text-2xl justify-between">
          Taux par région
        </CardTitle>
        <CardDescription>Répartition des taux par région</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartControls
          taxType={taxType}
          year={year}
          years={years}
          onTaxTypeChange={(value) => setTaxType(value as TaxTypes)}
          onYearChange={(value) => setYear(Number(value))}
        />
        <div className="flex justify-between items-start">
          {
            isLoading ? (
              <ChartSkeleton />
            ):(
             <Fragment>
              <div className="relative" style={{ width: "530px", height: "510px" }}>
                <svg ref={svgRef} />
              </div>
              <ScrollArea className="h-[500px] w-[250px] rounded-md border">
                <div className="p-4">
                  {data
                    .sort((a, b) => b.rate - a.rate)
                    .map((item, index) => (
                      <div
                        key={item.region}
                        className={`flex items-center gap-2 py-1 transition-opacity ${
                          hoveredRegion && hoveredRegion !== item.region
                            ? "opacity-50"
                            : "opacity-100"
                        }`}
                      >
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{
                            backgroundColor: d3.schemeCategory10[index % 10],
                          }}
                        />
                        <span className="text-sm">{item.region}</span>
                        <span className="text-sm font-medium ml-auto">
                          {item.rate.toFixed(2)}%
                        </span>
                      </div>
                    ))}
                </div>
              </ScrollArea>
             </Fragment> 
          )}
        </div>
      </CardContent>
    </Card>
  );
}
