import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "../ui/card";

const CardSkeleton = () => (
  <Card className="shadow-xl border-none rounded-3xl overflow-hidden">
    <div className="px-8 py-10 bg-muted-foreground/20 rounded-t-3xl">
      <Skeleton className="h-8 w-2/3 mb-2" />
      <Skeleton className="h-6 w-1/4" />
    </div>
    <CardContent className="bg-white dark:bg-zinc-900 p-8 space-y-6">
      <ul className="space-y-3">
        <li className="flex items-center gap-2">
          <Skeleton className="h-5 w-5 rounded-full" />
          <Skeleton className="h-4 w-2/3" />
        </li>
        <li className="flex items-center gap-2">
          <Skeleton className="h-5 w-5 rounded-full" />
          <Skeleton className="h-4 w-1/2" />
        </li>
      </ul>
      <Skeleton className="h-10 w-full rounded-xl mt-4" />
    </CardContent>
  </Card>
);

export default CardSkeleton;
