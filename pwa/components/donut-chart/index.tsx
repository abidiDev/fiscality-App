"use client";

import { useRef, useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { TaxTypes, taxTypesArray } from "@/constants";
import { ChartControls } from "./chart-controls";
import { ChartLegend } from "./chart-legend";
import { useDonutChart } from "@/hooks/useDonutChart";
import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";

export function DonutChart() {
  const svgRef = useRef<SVGSVGElement>(null) as React.RefObject<SVGSVGElement>;
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);
  const [taxType, setTaxType] = useState<TaxTypes>(taxTypesArray[0]);
  const [year, setYear] = useState<number>(2013);

  const years = [
    2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022,
  ];

  const { data = [], isLoading } = useQuery({
    queryKey: ["taxRates", taxType, year],
    queryFn: async () => {
      const response = await fetch(
        `https://localhost:8443/api/fiscal-data/graph3/${taxType.toLowerCase()}/${year}`
      );
      const result = await response.json();
      console.log("result: ",result);
      return result;
    },
    staleTime: Infinity,
    gcTime: Infinity, // Previously cacheTime
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });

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
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <div
            className="relative flex justify-start"
            style={{ height: "400px" }}
          >
            <svg ref={svgRef} />
            <ChartLegend data={data} hoveredRegion={hoveredRegion} />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
