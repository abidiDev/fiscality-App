import { useEffect } from "react";
import * as d3 from "d3";
import { ScatterDataPoint } from "@/components/scatter-plot/types";

interface UseScatterPlotProps {
  svgRef: React.RefObject<SVGSVGElement>;
  data: ScatterDataPoint[];
  selectedCommune: string | null;
  setHoveredCommune: (commune: string | null) => void;
  setSelectedCommune: React.Dispatch<React.SetStateAction<string | null>>;
}

export function useScatterPlot({
  svgRef,
  data,
  selectedCommune,
  setHoveredCommune,
  setSelectedCommune,
}: UseScatterPlotProps) {
  useEffect(() => {
    if (!svgRef.current) return;

    const margin = { top: 40, right: 60, bottom: 40, left: 60 };
    const width = 1000 - margin.left - margin.right;
    const height = 800 - margin.top - margin.bottom;

    const svg = d3
      .select(svgRef.current)
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const x = d3
      .scaleLinear()
      .domain([
        d3.min(data, (d) => d.rate * 0.95) || 0,
        d3.max(data, (d) => d.rate * 1.05) || 0,
      ])
      .range([0, width])
      .nice();

    const y = d3
      .scaleLinear()
      .domain([
        0,
        d3.max(data, (d) => d.vol * 1.1) || 0,
      ])
      .range([height, 0])
      .nice();

    const color = d3
      .scaleSequential()
      .domain([
        d3.min(data, (d) => d.vol) || 0,
        d3.max(data, (d) => d.vol) || 0,
      ])
      .interpolator(d3.interpolateViridis);

    // Add X axis
    svg
      .append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x).ticks(5))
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
      .text("Taux d'imposition (%)");

    // Add Y axis label
    svg
      .append("text")
      .attr("transform", "rotate(-90)")
      .attr("x", -height / 2)
      .attr("y", -margin.left + 15)
      .style("text-anchor", "middle")
      .style("font-size", "14px")
      .style("fill", "#666")
      .text("Volume collecté (€)");

    // Add grid lines
    svg
      .append("g")
      .attr("class", "grid")
      .attr("transform", `translate(0,${height})`)
      .call(
        d3
          .axisBottom(x)
          .ticks(5)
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

    // Add scatter points
    svg
      .selectAll("circle")
      .data(data)
      .join("circle")
      .attr("cx", (d) => x(d.rate))
      .attr("cy", (d) => y(d.vol))
      .attr("r", 5)
      .attr("fill", (d) => color(d.vol))
      .attr("stroke", "#fff")
      .attr("stroke-width", 2)
      .attr("cursor", "pointer")
      .on("mouseover", (event, d) => setHoveredCommune(d.commune))
      .on("mouseout", () => setHoveredCommune(null))
      .on("click", (event, d) => {
        setSelectedCommune((prevSelected) =>
          prevSelected === d.commune ? null : d.commune
        );
      });

    // Add some debug logging to check the data and scales
    console.log("Data points:", data);
    console.log("X domain:", x.domain());
    console.log("Y domain:", y.domain());
    console.log(
      "Point positions:",
      data.map((d) => ({
        commune: d.commune,
        x: x(d.rate),
        y: y(d.vol),
      }))
    );

    // Add labels for selected commune
    svg
      .selectAll(".commune-label")
      .data(data.filter((d) => d.commune === selectedCommune))
      .join("text")
      .attr("class", "commune-label")
      .attr("x", (d) => x(d.rate))
      .attr("y", (d) => y(d.vol) - 20)
      .text((d) => d.commune)
      .attr("text-anchor", "middle")
      .attr("font-size", "14px")
      .attr("font-weight", "bold")
      .attr("fill", "#333");
  }, [svgRef, data, selectedCommune, setHoveredCommune, setSelectedCommune]);
}
