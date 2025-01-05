"use client";
import { DonutChart } from "@/components/donut-chart";
import LineChart from "@/components/line-chart";
import { ScatterPlot } from "@/components/scatter-plot";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();



export default function Home() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex flex-col items-center justify-center gap-3">
        <LineChart />
        <ScatterPlot />
        <DonutChart />
      </div>
    </QueryClientProvider>
  );
}
