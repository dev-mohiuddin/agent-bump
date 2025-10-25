import { Card, CardContent } from "../ui/card";
import { Separator } from "../ui/separator";
import { Users, ChartColumn } from "lucide-react";

function TopCard() {
  return (
    <Card className="flex justify-between items-center">
      <CardContent className="py-4 flex justify-between items-center w-full">
        <div className="flex items-center gap-3">
          <div>
            <div className="rounded-full bg-green-500/10 p-5">
              <Users className="text-color1" size={36} />
            </div>
          </div>
          <div>
            <p className="text-muted-foreground">Total leads</p>
            <h1 className="text-2xl md:text-3xl">1,342</h1>
            <span className="flex items-center text-muted-foreground text-sm">
              +12% <p>this week</p>
            </span>
          </div>
        </div>
        <Separator orientation="vertical" className="h-16" />

        <div className="flex items-center gap-3">
          <div>
            <div className="rounded-full bg-red-500/10 p-5">
              <Users className="text-red-500" size={36} />
            </div>
          </div>
          <div>
            <p className="text-muted-foreground">Total Blog Views</p>
            <h1 className="text-2xl md:text-3xl">15,423</h1>
            <span className="flex items-center text-muted-foreground text-sm">
              +12% <p>this week</p>
            </span>
          </div>
        </div>

        <Separator orientation="vertical" className="h-16" />

        <div className="flex items-center gap-3">
          <div>
            <div className="rounded-full bg-green-500/10 p-5">
              <Users className="text-color1" size={36} />
            </div>
          </div>
          <div>
            <p className="text-muted-foreground">Blogs Published</p>
            <h1 className="text-2xl md:text-3xl">12</h1>
            <span className="flex items-center text-muted-foreground text-sm">
              +12% <p>this week</p>
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default TopCard;
