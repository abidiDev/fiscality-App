import { renderHook } from '@testing-library/react';
import { useDonutChart } from '../hooks/useDonutChart';
import * as d3 from 'd3';

// Mock d3
jest.mock('d3', () => ({
  select: jest.fn(() => ({
    selectAll: jest.fn(() => ({
      remove: jest.fn(),
      data: jest.fn().mockReturnThis(),
      enter: jest.fn().mockReturnThis(),
      append: jest.fn().mockReturnThis(),
      attr: jest.fn().mockReturnThis(),
      style: jest.fn().mockReturnThis(),
      html: jest.fn().mockReturnThis(),
      on: jest.fn().mockReturnThis(),
      filter: jest.fn().mockReturnThis(),
      text: jest.fn().mockReturnThis(),
    })),
    attr: jest.fn().mockReturnThis(),
    append: jest.fn().mockReturnThis(),
    style: jest.fn().mockReturnThis(),
    text: jest.fn().mockReturnThis(),
  })),
  scaleOrdinal: jest.fn(() => (d: string) => `#${d}`),
  schemeCategory10: [],
  pie: jest.fn(() => {
    const pieFunction = (data: any[]) => data.map((d, i) => ({
      data: d,
      startAngle: (i * Math.PI) / 2,
      endAngle: ((i + 1) * Math.PI) / 2,
      padAngle: 0,
      value: d.rate,
    }));
    pieFunction.value = jest.fn().mockReturnThis();
    pieFunction.sort = jest.fn().mockReturnThis();
    return pieFunction;
  }),
  arc: jest.fn(() => {
    const arcFunction = () => 'M0,0Z';
    arcFunction.innerRadius = jest.fn().mockReturnThis();
    arcFunction.outerRadius = jest.fn().mockReturnThis();
    arcFunction.centroid = jest.fn().mockReturnValue([0, 0]);
    return arcFunction;
  }),
}));

describe('useDonutChart', () => {
  const mockSetHoveredRegion = jest.fn();
  const mockSvgRef = { current: document.createElementNS('http://www.w3.org/2000/svg', 'svg') };
  const mockData = [
    { region: 'Region 1', rate: 25 },
    { region: 'Region 2', rate: 75 },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should not create chart when svgRef is null', () => {
    renderHook(() =>
      useDonutChart({
        svgRef: { current: null },
        data: mockData,
        setHoveredRegion: mockSetHoveredRegion,
      })
    );

    expect(d3.select).not.toHaveBeenCalled();
  });

  it('should create chart when svgRef is available', () => {
    renderHook(() =>
      useDonutChart({
        svgRef: mockSvgRef,
        data: mockData,
        setHoveredRegion: mockSetHoveredRegion,
      })
    );

    expect(d3.select).toHaveBeenCalledWith(mockSvgRef.current);
  });

 
});