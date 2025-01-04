import { DonutChart } from "@/components/donut-chart";
import LineChart from "@/components/line-chart";
import { ScatterPlot } from "@/components/scatter-plot";

const mockLineChartProps = {
  input: {
    taxType: "CFE",
    startYear: 2020,
    endYear: 2022
  },
  data: [
    {
      region: "Île-de-France",
      values: [
        { year: 2020, rate: 25.4 },
        { year: 2021, rate: 25.7 },
        { year: 2022, rate: 26.1 }
      ]
    },
    {
      region: "Bretagne",
      values: [
        { year: 2020, rate: 22.8 },
        { year: 2021, rate: 23.1 },
        { year: 2022, rate: 23.4 }
      ]
    },
    {
      region: "Nouvelle-Aquitaine",
      values: [
        { year: 2020, rate: 24.2 },
        { year: 2021, rate: 24.5 },
        { year: 2022, rate: 24.8 }
      ]
    },
    {
      region: "Provence-Alpes-Côte d'Azur",
      values: [
        { year: 2020, rate: 23.5 },
        { year: 2021, rate: 23.9 },
        { year: 2022, rate: 24.2 }
      ]
    }
  ]
};

const mockScatterPlotProps = {
  data: [
    { commune: "Paris", rate: 25.4, volume: 100000 },
    { commune: "Lyon", rate: 23.5, volume: 80000 },
    { commune: "Marseille", rate: 24.2, volume: 90000 },
    { commune: "Nice", rate: 23.8, volume: 80000 },
    { commune: "Bordeaux", rate: 24.2, volume: 90000 },
    { commune: "Lille", rate: 23.1, volume: 80000 },
    { commune: "Toulouse", rate: 24.2, volume: 90000 },
    { commune: "Nantes", rate: 23.22, volume: 80000 },
    { commune: "Strasbourg", rate: 24.28, volume: 90000 },
    { commune: "Montpellier", rate: 23.87, volume: 80000 },
  ]
};

const mockDonutChartProps = {
  data: [
    { region: "Île-de-France", percentage: 25.4 },
    { region: "Bretagne", percentage: 22.8 },
    { region: "Nouvelle-Aquitaine", percentage: 24.2 },
    { region: "Provence-Alpes-Côte d'Azur", percentage: 10.5 },
  ]
};

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <LineChart data={mockLineChartProps.data} />
      <ScatterPlot data={mockScatterPlotProps.data} />
      <DonutChart data={mockDonutChartProps.data} />
    </div>
  );
}