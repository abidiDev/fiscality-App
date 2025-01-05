import { Dispatch, SetStateAction, useEffect, useMemo } from "react";
import * as d3 from "d3";
import { HoveredPoint, LineChartData, LineDataPoint } from "@/components/line-chart/types";


interface UseLineChartProps {
  svgRef: React.RefObject<SVGSVGElement>;
  data: LineChartData[];
  startYear: number;
  endYear: number;
  setHoveredPoint: Dispatch<SetStateAction<HoveredPoint | null>>;
}

export function useLineChart({ svgRef, data, startYear, endYear, setHoveredPoint }: UseLineChartProps) {
  
  const colorScale = useMemo(() => {
    return d3.scaleOrdinal<string>()
      .domain(data.map(d => d.region))
      .range(d3.schemeTableau10);
  }, [data]);
  
  const sanitizeSelector = (str: string) => {
    return str.replace(/[^a-z0-9]/gi, '-').toLowerCase();
  };

  useEffect(() => {
    if (!svgRef.current) return

    // Clear any existing SVG content
    d3.select(svgRef.current).selectAll('*').remove()

    const margin = { top: 20, right: 20, bottom: 30, left: 40 }
    const width = 600 - margin.left - margin.right
    const height = 400 - margin.top - margin.bottom

    const svg = d3.select(svgRef.current)
      .attr('width', width + margin.left + margin.right)
      .attr('height', height + margin.top + margin.bottom)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`)

    const x = d3.scaleLinear()
      .domain([startYear, endYear])
      .range([0, width])

    const y = d3.scaleLinear()
      .domain([24, 28])
      .range([height, 0])

    // Add X axis
    svg.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(x).ticks(endYear - startYear + 1).tickFormat(d => Math.round(d as number).toString()))
      .call(g => {
        g.select('.domain').attr('stroke', '#666')
        g.selectAll('.tick line').attr('stroke', '#999')
        g.selectAll('.tick text').attr('fill', '#666')
      })

    // Add Y axis
    svg.append('g')
      .call(d3.axisLeft(y).ticks(5))
      .call(g => {
        g.select('.domain').attr('stroke', '#666')
        g.selectAll('.tick line').attr('stroke', '#999')
        g.selectAll('.tick text').attr('fill', '#666')
      })

    // Add X axis label
    svg.append('text')
      .attr('x', width / 2)
      .attr('y', height + margin.bottom)
      .style('text-anchor', 'middle')
      .style('font-size', '12px')
      .style('fill', '#666')
      .text('Année')

    // Add Y axis label
    svg.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('x', -height / 2)
      .attr('y', -margin.left + 10)
      .style('text-anchor', 'middle')
      .style('font-size', '12px')
      .style('fill', '#666')
      .text('Taux d\'imposition (%)')

    // Add grid lines
    svg.append('g')
      .attr('class', 'grid')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(x).ticks(endYear - startYear + 1).tickSize(-height).tickFormat(() => ''))
      .call(g => {
        g.select('.domain').remove()
        g.selectAll('.tick line').attr('stroke', '#e5e5e5')
      })

    svg.append('g')
      .attr('class', 'grid')
      .call(d3.axisLeft(y).ticks(5).tickSize(-width).tickFormat(() => ''))
      .call(g => {
        g.select('.domain').remove()
        g.selectAll('.tick line').attr('stroke', '#e5e5e5')
      })

    // Create line generator
    const line = d3.line<LineDataPoint>()
      .x(d => x(d.year))
      .y(d => y(d.rate))

    // Add lines for each region
    data.forEach(region => {
      const filteredValues = region.values
        .filter(d => d.year >= startYear && d.year <= endYear)

      // Only proceed if there are filtered values
      if (filteredValues.length > 0) {
        // Add the line
        svg.append('path')
          .datum(filteredValues)
          .attr('fill', 'none')
          .attr('stroke', colorScale(region.region))
          .attr('stroke-width', 2)
          .attr('d', line)

        // Add dots for each data point
        svg.selectAll(`.dot-${sanitizeSelector(region.region)}`)
          .data(filteredValues)
          .join('circle')
          .attr('class', `dot-${sanitizeSelector(region.region)}`)
          .attr('cx', d => x(d.year))
          .attr('cy', d => y(d.rate))
          .attr('r', 4)
          .attr('fill', colorScale(region.region))
          .attr('stroke', '#fff')
          .attr('stroke-width', 2)
          .on('mouseover', (event, d) => {
            setHoveredPoint({ ...d, region: region.region })
          })
          .on('mouseout', () => {
            setHoveredPoint(null)
          })
      }
    })
  }, [data, startYear, endYear, colorScale, svgRef, setHoveredPoint])

  return {
    colorScale
  }
} 