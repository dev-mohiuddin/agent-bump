import React, { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

import TableSkeleton from "@/components/loading/table-skeleton";
import { getAllOverrideLogs } from "@/api/override-log";

function OverrideLogs() {
  const [tab, setTab] = useState("all");
  const [allLogs, setAllLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
  });

  const fetchAllLogs = async (page = 1) => {
    try {
      setLoading(true);
      const res = await getAllOverrideLogs();
      if (res?.status) {
        setAllLogs(res?.data?.data);

        setPagination({
          page: res.page,
          totalPages: res.totalPages,
        });

      }
    } catch (error) {
      console.error("Failed to fetch Package", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllLogs();
  }, []);

  return (
    <div className="container py-4">
      <Card className="p-4">
        <div className="flex justify-between items-center mb-4">
          <Tabs value={tab} onValueChange={setTab} className="space-x-2">
            <TabsList>
              <TabsTrigger value="all">Override Logs</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
        <div className="overflow-x-auto">
          {loading ? (
            <TableSkeleton />
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="p-2">Reason</th>
                  <th className="p-2">Note</th>
                  <th className="p-2">Performed For</th>
                  <th className="p-2">Performed By</th>
                  <th className="p-2">Date</th>
                </tr>
              </thead>
              <tbody>
                {allLogs?.map((log) => (
                  <tr
                    key={log?._id}
                    className="border-b hover:bg-stone-200 dark:hover:bg-stone-800"
                  >
                    <td className="p-2 capitalize">{log?.reason}</td>
                    <td className="p-2">{log?.note}</td>
                    <td className="p-2 capitalize">{log?.performedFor[0]?.name}</td>
                    <td className="p-2 capitalize">{log?.performedBy[0]?.name}</td>
                    <td className="p-2 capitalize">{new Date(log?.createdAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </Card>
    </div>
  );
}

export default OverrideLogs;
