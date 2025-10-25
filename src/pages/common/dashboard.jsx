import React from "react";
import { Button } from "@/components/ui/button";
import { Sun, Moon, Coins } from "lucide-react";
import TopCard from "@/components/dashboard/top-card";
import DashboardChart from "@/components/dashboard/dashboard-chart";
import DashboardTable from "@/components/common/leads-table";
import { useTheme } from "@/components/theme/theme-provider";
import { useSelector } from "react-redux";
import RoleGuard from "@/components/common/RoleGuard";
// import Notification from "../notification/Notification";


function Dashboard() {
  const { user } = useSelector((state) => state?.authUser);
  const { setTheme, theme } = useTheme();

  return (
    <div className="container py-4">
      <div className="flex justify-between items-center">
        {/* <Notification /> */}
        <div className="text-2x md:text-3xl ">
          Good Morning {user?.name} 👋🏼,
        </div>
        <div className="flex items-center gap-2">
          <RoleGuard allowRoles={['agent', "ogr-admin"]}><p>{user?.credit} blog credits remaining</p></RoleGuard>
          <div className="flex items-center gap-1.5 bg-white dark:bg-stone-800 shadow p-1 rounded-full">
            <Button
              variant="outline"
              onClick={() => setTheme("light")}
              size="icon"
              className={`bg-color4 dark:bg-black rounded-full ${
                theme === "light"
                  ? " bg-color1 hover:bg-color1 hover:text-white  text-white"
                  : ""
              }`}
            >
              <Sun size={20} className="" />
            </Button>
            <Button
              variant="outline"
              onClick={() => setTheme("dark")}
              size="icon"
              className={`bg-color4 rounded-full ${
                theme === "dark"
                  ? " bg-color2 hover:bg-color2  text-black hover:text-black"
                  : ""
              }`}
            >
              <Moon size={20} className="" />
            </Button>
          </div>
        </div>
      </div>
      <div className="mt-8 space-y-6">
        <TopCard />
        <DashboardChart />
        <DashboardTable />
      </div>
    </div>
  );
}

export default Dashboard;
