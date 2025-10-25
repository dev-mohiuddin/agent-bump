import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useToast } from "@/hooks/use-toast";
import { MoreVertical, Plus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { getAllPackage, deletePackage } from "@/api/package";
import TableSkeleton from "@/components/loading/table-skeleton";
import DeleteDialog from "@/components/common/delete-dialog";

function Packages() {
  const { toast } = useToast();
  const [tab, setTab] = useState("all");
  const [selectedRows, setSelectedRows] = useState([]);
  const [allPackage, setallPackage] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const navigate = useNavigate();
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
  });

  const fetchallPackage = async (page = 1) => {
    try {
      setLoading(true);
      const res = await getAllPackage();
      if (res.status) {
        setallPackage(res.data);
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

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      const res = await deletePackage(deleteId);
      if (res.status) {
        toast({
          title: res.message,
        });
        setallPackage((prev) => prev.filter((pack) => pack._id !== deleteId));
      } else {
        toast({
          title: res.message,
        });
      }
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  useEffect(() => {
    fetchallPackage();
  }, []);

  return (
    <div className="container py-4">
      <Card className="p-4">
        <div className="flex justify-between items-center mb-4">
          <Tabs value={tab} onValueChange={setTab} className="space-x-2">
            <TabsList>
              <TabsTrigger value="all">Packages</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="space-x-2 flex items-center">
            {selectedRows.length > 0 && (
              <>
                <Button variant="destructive">Delete</Button>
                <Button variant="secondary">Update</Button>
              </>
            )}
            <Link to="/package/add">
              <Button>
                <Plus /> Add Package
              </Button>
            </Link>
          </div>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <TableSkeleton />
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  <th className="p-2">Name</th>
                  <th className="p-2">Price</th>
                  <th className="p-2">Credit</th>
                  <th className="p-2">Type</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {allPackage?.map((pack) => (
                  <tr
                    key={pack._id}
                    className="border-b hover:bg-stone-200 dark:hover:bg-stone-800"
                  >
                    <td className="p-2 capitalize">{pack.name}</td>
                    <td className="p-2">${pack.price}</td>
                    <td className="p-2 capitalize">{pack.credit}</td>
                    <td className="p-2">
                      <Badge variant={"success"}>{pack.type}</Badge>
                    </td>
                    <td className="p-2">
                      <Badge
                        variant={
                          pack.status === "active" ? "success" : "destructive"
                        }
                      >
                        {pack.status === "active" ? "Active" : "Inactive"}
                      </Badge>
                    </td>
                    <td className="p-2">
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button size="icon" variant="ghost">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-32">
                          <div>
                            <Button
                              variant="ghost"
                              className="w-full justify-start"
                            >
                              View
                            </Button>

                            <Button
                              onClick={() => {
                                navigate(`/package/edit/${pack._id}`, {
                                  state: { pack },
                                });
                              }}
                              variant="ghost"
                              className="w-full justify-start"
                            >
                              Edit
                            </Button>

                            <Button
                              variant="ghost"
                              className="w-full justify-start text-red-500"
                              onClick={() => {
                                setDeleteId(pack._id);
                                setDeleteDialogOpen(true);
                              }}
                            >
                              Delete
                            </Button>
                          </div>
                        </PopoverContent>
                      </Popover>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </Card>

      <DeleteDialog
        isOpen={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDelete}
      />
    </div>
  );
}

export default Packages;
