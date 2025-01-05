import { Skeleton } from "../ui/skeleton";

export default function ChartSkeleton() {
  return (
    <div className="flex w-full justify-between gap-10 items-start">
      <Skeleton className="w-[500px] h-[500px] rounded-full" />
      <div className="space-y-2">
        {Array.from({ length: 20 }).map((_, index) => (
          <div key={index} className="flex items-center space-x-2">
            <Skeleton className="h-4 w-4 rounded-full" />
            <Skeleton className="h-4 w-[150px]" />
          </div>
        ))}
      </div>
    </div>
  );
}
