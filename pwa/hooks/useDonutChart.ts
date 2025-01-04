import { useEffect } from "react";
import * as d3 from "d3";
import { FranceRegions, FranceRegionsColors } from "@/constants";
import { DonutDataPoint } from "@/components/donut-chart/types";

interface UseDonutChartProps {
  svgRef: React.RefObject<SVGSVGElement>;
  data: DonutDataPoint[];
  setHoveredRegion: (region: string | null) => void;
}

export function useDonutChart({ svgRef, data, setHoveredRegion }: UseDonutChartProps) {
  useEffect(() => {
    if (!svgRef.current) return;

    // Clear any existing SVG content
    d3.select(svgRef.current).selectAll("*").remove();

    const margin = { top: 40, right: 40, bottom: 40, left: 40 };
    const width = 400 - margin.left - margin.right;
    const height = 400 - margin.top - margin.bottom;
    const radius = Math.min(width, height) / 2;

    const svg = d3
      .select(svgRef.current)
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr(
        "transform",
        `translate(${width / 2 + margin.left},${height / 2 + margin.top})`
      );

    const arc = d3
      .arc()
      .innerRadius(radius * 0.6)
      .outerRadius(radius);

    const pie = d3
      .pie<DonutDataPoint>()
      .value((d) => d.percentage)
      .sort(null);

    // Add the arcs
    svg
      .selectAll("path")
      .data(pie(data))
      .join("path")
      // @ts-expect-error d3 types are not compatible with typescript
      .attr("d", arc)
      .attr("fill", (d) => FranceRegionsColors[d.data.region as FranceRegions])
      .attr("stroke", "white")
      .style("stroke-width", "2px")
      .style("cursor", "pointer")
      .on("mouseover", (event, d) => {
        d3.select(event.currentTarget)
          .transition()
          .duration(200)
          .attr("transform", () => {
            // @ts-expect-error d3 types are not compatible with typescript
            const [x, y] = arc.centroid(d);
            const scale = 1.1;
            return `translate(${x * 0.05},${y * 0.05}) scale(${scale})`;
          });
        setHoveredRegion(d.data.region);
      })
      .on("mouseout", (event) => {
        d3.select(event.currentTarget)
          .transition()
          .duration(200)
          .attr("transform", "translate(0,0) scale(1)");
        setHoveredRegion(null);
      });

    // Add percentage labels
    const labelArc = d3
      .arc()
      .innerRadius(radius * 0.8)
      .outerRadius(radius * 0.8);

    svg
      .selectAll("text")
      .data(pie(data))
      .join("text")
      // @ts-expect-error d3 types are not compatible with typescript
      .attr("transform", (d) => `translate(${labelArc.centroid(d)})`)
      .attr("dy", "0.35em")
      .attr("text-anchor", "middle")
      .attr("fill", "#fff")
      .attr("font-size", "12px")
      .attr("font-weight", "bold")
      .text((d) => `${d.data.percentage}%`);
  }, [data, svgRef, setHoveredRegion]);
} 