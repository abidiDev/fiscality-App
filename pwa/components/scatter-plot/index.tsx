"use client";

import { Fragment, useRef, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../ui/card";
import { FranceDepartments, TaxTypes, taxTypesArray } from "@/constants";
import { ChartControls } from "./chart-controls";
import { ChartTooltip } from "./chart-tooltip";
import { useScatterPlot } from "@/hooks/useScatterPlot";
import { useQuery } from "@tanstack/react-query";
import { ScatterDataPoint } from "./types";
import ChartSkeleton from "./chart-skelleton";

export function ScatterPlot() {
  const svgRef = useRef<SVGSVGElement>(null) as React.RefObject<SVGSVGElement>;
  const [selectedCommune, setSelectedCommune] = useState<string | null>(null);
  const [hoveredCommune, setHoveredCommune] = useState<string | null>(null);
  const [department, setDepartment] = useState<FranceDepartments>(FranceDepartments.AIN);
  const [taxType, setTaxType] = useState<TaxTypes>(taxTypesArray[0]);
  const [year, setYear] = useState<number>(2013);

  const years =[2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022]

  const { data = [], isLoading } = useQuery<ScatterDataPoint[]>({
    queryKey: ["scatterPlot", department, taxType, year],
    queryFn: async () => {
      const params = new URLSearchParams({
        department: String(department),
        taxType: taxType.toString().toLowerCase(),
        year: year.toString(),
      });
      const response = await fetch(
        `https://localhost:8443/api/fiscal-data/graph2?${params.toString()}`
      );
      const result = await response.json();
      console.log(result);
      return result;
    },
    staleTime: Infinity,
    gcTime: Infinity,
    refetchOnMount: false,
    refetchOnWindowFocus: false,
  });

  useScatterPlot({
    svgRef,
    data,
    selectedCommune,
    setHoveredCommune,
    setSelectedCommune,
  });

  return (
    <Card className="w-full max-w-6xl">
      <CardHeader>
        <CardTitle className="flex items-center text-2xl justify-between">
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
        <div className="relative" style={{ width: "1000px", height: "800px" }}>
          {isLoading ? (
            <ChartSkeleton />
          ) : (
            <Fragment>
              <svg ref={svgRef} className="w-full h-full" />
              <ChartTooltip data={data} hoveredCommune={hoveredCommune} />
            </Fragment>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
