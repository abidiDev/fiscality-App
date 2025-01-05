import { Dispatch, SetStateAction, useEffect } from "react";
import * as d3 from "d3";
import { HoveredPoint, LineChartData, LineDataPoint } from "@/components/line-chart/types";
import { getMaxRate, getMinRate } from "@/components/line-chart";

function sanitizeClassName(str: string): string {
  return str.replace(/[^a-zA-Z0-9-]/g, "-");
}

function generateRandomColor(): string {
  // Generate pastel colors for better visibility
  const hue = Math.random() * 360;
  return `hsl(${hue}, 70%, 60%)`;
}

interface UseLineChartProps {
  svgRef: React.RefObject<SVGSVGElement>;
  data: LineChartData[];
  startYear: number;
  endYear: number;
  setHoveredPoint: Dispatch<SetStateAction<HoveredPoint | null>>;
}

export function useLineChart({ svgRef, data, startYear, endYear, setHoveredPoint }: UseLineChartProps) {
  useEffect(() => {
    // Add guard clauses
    if (!svgRef.current) return;
    if (!Array.isArray(data) || data.length === 0) return;

    // Clear previous visualization
    d3.select(svgRef.current).selectAll("*").remove();

    const margin = { top: 40, right: 120, bottom: 40, left: 60 };
    const width = 1000 - margin.left - margin.right;
    const height = 600 - margin.top - margin.bottom;

    const svg = d3
      .select(svgRef.current)
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const x = d3.scaleLinear().domain([startYear, endYear]).range([0, width]);

    const y = d3
      .scaleLinear()
      .domain([
        Math.max(getMinRate(data) - 1, 0),
        Math.min(getMaxRate(data) + 1, 100),
      ])
      .range([height, 0]);

    // Add X axis
    svg
      .append("g")
      .attr("transform", `translate(0,${height})`)
      .call(
        d3
          .axisBottom(x)
          .ticks(3)
          .tickFormat((d) => d.toString())
      )
      .call((g) => {
        g.select(".domain").attr("stroke", "#666");
        g.selectAll(".tick line").attr("stroke", "#999");
        g.selectAll(".tick text").attr("fill", "#666");
      });

    // Add Y axis
    svg
      .append("g")
      .call(d3.axisLeft(y).ticks(5))
      .call((g) => {
        g.select(".domain").attr("stroke", "#666");
        g.selectAll(".tick line").attr("stroke", "#999");
        g.selectAll(".tick text").attr("fill", "#666");
      });

    // Add X axis label
    svg
      .append("text")
      .attr("x", width / 2)
      .attr("y", height + margin.bottom - 5)
      .style("text-anchor", "middle")
      .style("font-size", "14px")
      .style("fill", "#666")
      .text("Année");

    // Add Y axis label
    svg
      .append("text")
      .attr("transform", "rotate(-90)")
      .attr("x", -height / 2)
      .attr("y", -margin.left + 15)
      .style("text-anchor", "middle")
      .style("font-size", "14px")
      .style("fill", "#666")
      .text("Taux d'imposition (%)");

    // Add grid lines
    svg
      .append("g")
      .attr("class", "grid")
      .attr("transform", `translate(0,${height})`)
      .call(
        d3
          .axisBottom(x)
          .ticks(3)
          .tickSize(-height)
          .tickFormat(() => "")
      )
      .call((g) => {
        g.select(".domain").remove();
        g.selectAll(".tick line").attr("stroke", "#e5e5e5");
      });

    svg
      .append("g")
      .attr("class", "grid")
      .call(
        d3
          .axisLeft(y)
          .ticks(5)
          .tickSize(-width)
          .tickFormat(() => "")
      )
      .call((g) => {
        g.select(".domain").remove();
        g.selectAll(".tick line").attr("stroke", "#e5e5e5");
      });

    // Create line generator
    const line = d3
      .line<LineDataPoint>()
      .x((d) => x(d.year))
      .y((d) => y(d.rate));

    // Create a color map for consistent colors per region
    const regionColorMap = new Map(
      data.map(region => [region.region, generateRandomColor()])
    );

    // Add lines for each region
    data.forEach((region) => {
      const regionColor = regionColorMap.get(region.region) || '#000000';
      
      // Add the line
      svg
        .append("path")
        .datum(region.values)
        .attr("fill", "none")
        .attr("stroke", regionColor)
        .attr("stroke-width", 2)
        .attr("d", line);

      // Add dots for each data point
      svg
        .selectAll(`.dot-${sanitizeClassName(String(region.region))}`)
        .data(region.values)
        .join("circle")
        .attr("class", `dot-${sanitizeClassName(String(region.region))}`)
        .attr("cx", (d) => x(d.year))
        .attr("cy", (d) => y(d.rate))
        .attr("r", 4)
        .attr("fill", regionColor)
        .attr("stroke", "white")
        .attr("stroke-width", 2)
        .on("mouseover", function(event, d) {
          d3.select(this)
            .attr("r", 6)
            .attr("stroke-width", 3);
          setHoveredPoint({
            year: d.year,
            rate: d.rate,
            region: region.region
          });
        })
        .on("mouseout", function() {
          d3.select(this)
            .attr("r", 4)
            .attr("stroke-width", 2);
          setHoveredPoint(null);
        });
    });

    // Update legend to use the same random colors
    const legend = svg
      .append("g")
      .attr("font-family", "sans-serif")
      .attr("font-size", 12)
      .attr("text-anchor", "start")
      .selectAll("g")
      .data(data)
      .join("g")
      .attr("transform", (d, i) => `translate(${width + 10},${i * 25})`);

    legend
      .append("rect")
      .attr("x", 0)
      .attr("width", 19)
      .attr("height", 19)
      .attr("fill", (d) => regionColorMap.get(d.region) || '#000000');

    legend
      .append("text")
      .attr("x", 24)
      .attr("y", 9.5)
      .attr("dy", "0.32em")
      .text((d) => d.region);

  }, [data, endYear, startYear, svgRef, setHoveredPoint]);
} 