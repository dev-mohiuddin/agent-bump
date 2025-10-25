"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useTheme } from "../theme/theme-provider";

const barData = [
  { date: "May 1", leads: 70 },
  { date: "May 2", leads: 120 },
  { date: "May 3", leads: 100 },
  { date: "May 4", leads: 150 },
  { date: "May 5", leads: 65 },
  { date: "May 6", leads: 130 },
  { date: "May 7", leads: 75 },
  { date: "May 8", leads: 140 },
  { date: "May 9", leads: 160 },
  { date: "May 10", leads: 60 },
  { date: "May 11", leads: 145 },
  { date: "May 12", leads: 130 },
  { date: "May 13", leads: 125 },
  { date: "May 14", leads: 150 },
];

const pieData = [
  { name: "Converted", value: 25 },
  { name: "Remaining", value: 75 },
];

const COLORS = ["#D6F94D", "#0F1F16"];

export default function DashboardChart() {
  const { theme } = useTheme();

  const tooltipStyle =
    theme === "dark"
      ? {
          backgroundColor: "#000",
          border: "1px solid #333",
          color: "#fff",
          borderRadius: "4px",
          fontSize: "12px",
        }
      : {
          backgroundColor: "#fff",
          border: "1px solid #ddd",
          color: "#000",
          borderRadius: "4px",
          fontSize: "12px",
        };
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* Bar Chart */}
      <Card className="col-span-2">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div className="text-sm text-muted-foreground mb-2">Leads</div>
            <div>
              <p className="text-xs text-muted-foreground">May 1 - May 14</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={barData}>
              <XAxis dataKey="date" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar
                dataKey="leads"
                radius={[4, 4, 0, 0]}
                fill="url(#barGradient)"
              />
              <defs>
                <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E5FF6C" />
                  <stop offset="100%" stopColor="#1FAF53" />
                </linearGradient>
              </defs>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Pie Chart */}
      <Card>
        <CardContent className="pt-8 flex flex-col items-center justify-center">
          <div className="text-sm text-muted-foreground mb-2">
            Conversion Rate
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                innerRadius={20} // smaller innerRadius
                outerRadius={70}
                paddingAngle={2}
              >
                {pieData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-between items-center w-full">
            <div className="mt-4 text-lg font-semibold">12.32%</div>
            <div className="text-xs text-color1">↑ 5% this month</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
