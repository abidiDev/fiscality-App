import { useEffect } from "react";
import * as d3 from "d3";
import { DonutDataPoint } from "../components/donut-chart/types";

interface UseDonutChartProps {
  svgRef: React.RefObject<SVGSVGElement>;
  data: DonutDataPoint[];
  setHoveredRegion: (region: string | null) => void;
}

export function useDonutChart({ svgRef, data, setHoveredRegion }: UseDonutChartProps) {
  useEffect(() => {
    if (!svgRef.current) return

    // Clear any existing SVG content
    d3.select(svgRef.current).selectAll('*').remove()

    const margin = { top: 20, right: 20, bottom: 20, left: 20 }
    const width = 530 - margin.left - margin.right
    const height = 510 - margin.top - margin.bottom
    const radius = Math.min(width, height) / 2

    const svg = d3.select(svgRef.current)
      .attr('width', width + margin.left + margin.right)
      .attr('height', height + margin.top + margin.bottom)
      .append('g')
      .attr('transform', `translate(${width / 2 + margin.left},${height / 2 + margin.top})`)

    const color = d3.scaleOrdinal(d3.schemeCategory10)

    const pie = d3.pie<DonutDataPoint>()
      .value(d => d.rate)
      .sort(null)

    const arc = d3.arc<d3.PieArcDatum<DonutDataPoint>>()
      .innerRadius(radius * 0.6)
      .outerRadius(radius)

    const outerArc = d3.arc<d3.PieArcDatum<DonutDataPoint>>()
      .innerRadius(radius * 0.9)
      .outerRadius(radius * 0.9)

    const arcs = svg.selectAll('arc')
      .data(pie(data))
      .enter()
      .append('g')
      .attr('class', 'arc')

    arcs.append('path')
      .attr('d', arc)
      .attr('fill', (d, i) => color(i.toString()))
      .attr('stroke', 'white')
      .style('stroke-width', '2px')
      .style('opacity', 0.7)
      .on('mouseover', function (event, d) {
        d3.select(this).style('opacity', 1)
        setHoveredRegion(d.data.region)
      })
      .on('mouseout', function () {
        d3.select(this).style('opacity', 0.7)
        setHoveredRegion(null)
      })

    // Add polylines for labels
    const threshold = 0.5 // Show labels for regions with rate >= threshold
    arcs.filter(d => d.data.rate >= threshold)
      .append('polyline')
      .attr('stroke', 'black')
      .style('fill', 'none')
      .attr('stroke-width', 1)
      // @ts-expect-error d3 types are not compatible with typescript
      .attr('points', function(d) {
        const pos = outerArc.centroid(d)
        const midAngle = d.startAngle + (d.endAngle - d.startAngle) / 2
        pos[0] = radius * 0.95 * (midAngle < Math.PI ? 1 : -1)
        return [arc.centroid(d), outerArc.centroid(d), pos]
      })

    // Add labels
    arcs.filter(d => d.data.rate >= threshold)
      .append('text')
      .attr('dy', '.35em')
      .html(function(d) {
        const pos = outerArc.centroid(d)
        const midAngle = d.startAngle + (d.endAngle - d.startAngle) / 2
        pos[0] = radius * 0.99 * (midAngle < Math.PI ? 1 : -1)
        return `${d.data.rate.toFixed(2)}%`
      })
      .attr('transform', function(d) {
        const pos = outerArc.centroid(d)
        const midAngle = d.startAngle + (d.endAngle - d.startAngle) / 2
        pos[0] = radius * 0.99 * (midAngle < Math.PI ? 1 : -1)
        return `translate(${pos})`
      })
      .style('text-anchor', function(d) {
        const midAngle = d.startAngle + (d.endAngle - d.startAngle) / 2
        return midAngle < Math.PI ? 'start' : 'end'
      })
      .style('font-size', '10px')

    // Add center text
    svg.append('text')
      .attr('text-anchor', 'middle')
      .attr('dy', '.35em')
      .text('Taux par région')
      .style('font-size', '16px')
      .style('font-weight', 'bold')

  }, [data, svgRef, setHoveredRegion])
} 