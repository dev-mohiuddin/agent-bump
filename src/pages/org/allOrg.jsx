import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Plus,
  Upload,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { getAllOrg, deleteOrg } from "@/api/org";
import TableSkeleton from "@/components/loading/table-skeleton";
import DeleteDialog from "@/components/common/delete-dialog";

function AllOrg() {
  const { toast } = useToast();
  const [allOrg, setAllOrg] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const navigate = useNavigate();
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    pages: 1,
  });

  const handleCheckboxChange = (index) => {
    setSelectedRows((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const fetchOrg = async (page = 1) => {
    try {
      setLoading(true);
      const res = await getAllOrg({ page });
      if (res.status) {
        setAllOrg(res.organizations);
        setPagination(res.pagination);
      }
    } catch (error) {
      console.error("Failed to fetch orgs", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrg();
  }, []);

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      const res = await deleteOrg(deleteId);
      if (res.status) {
        toast({
          title: res.message,
        });
        setAllOrg((prev) => prev.filter((item) => item._id !== deleteId));
      } else {
        toast({
          title: res.message,
        });
      }
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  return (
    <div className="container py-4">
      <Card className="p-4">
        <div className="flex justify-between items-center mb-4">
          <Tabs value="all-org">
            <TabsList>
              <TabsTrigger value="all-org">All Organization</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="space-x-2 flex items-center">
            {selectedRows.length > 0 && (
              <>
                <Button variant="destructive">Delete</Button>
                <Button variant="secondary">Update</Button>
              </>
            )}
            <Button variant="outline">
              <Upload /> Export
            </Button>
            <Link to="/organization/add">
              <Button>
                <Plus /> Add Organization
              </Button>
            </Link>
          </div>
        </div>

        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline">Filter</Button>
          <Input className="w-72" placeholder="Search customer..." />
        </div>

        {loading ? (
          <TableSkeleton />
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-gray-500 border-b">
                  {/* <th className="p-2">
                    <input type="checkbox" disabled />
                  </th> */}
                  <th className="p-2">Name</th>
                  <th className="p-2">Email</th>
                  <th className="p-2">Phone</th>
                  <th className="p-2">Company</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">Action</th>
                </tr>
              </thead>
              <tbody>
                {allOrg.map((org, index) => (
                  <tr
                    key={org._id}
                    className="border-b hover:bg-stone-200 dark:hover:bg-stone-800"
                  >
                    {/* <td className="p-2">
                      <input
                        type="checkbox"
                        checked={selectedRows.includes(index)}
                        onChange={() => handleCheckboxChange(index)}
                      />
                    </td> */}
                    <td className="p-2 font-medium">{org.name}</td>
                    <td className="p-2">{org.email}</td>
                    <td className="p-2">{org.phone}</td>
                    <td className="p-2">{org.companyName}</td>
                    <td className="p-2">
                      <Badge variant={org.isActive ? "success" : "destructive"}>
                        {org.isActive ? "Active" : "Inactive"}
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
                              Active
                            </Button>

                            <Button
                              onClick={() => {
                                navigate(`/organization/edit/${org._id}`, {
                                  state: { org },
                                });
                              }}
                              variant="ghost"
                              className="w-full justify-start"
                            >
                              Edit
                            </Button>

                            <Button
                              onClick={() => {
                                setDeleteId(org._id);
                                setDeleteDialogOpen(true);
                              }}
                              variant="ghost"
                              className="w-full justify-start text-red-500"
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
            {allOrg?.length === 0 && (
              <div className="h-20 justify-center items-center flex">
                No data avilable
              </div>
            )}
          </div>
        )}

        {/* <div className="flex justify-between items-center mt-4">
          <div className="text-sm text-muted-foreground">
            Page {pagination.page} of {pagination.pages}
          </div>
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              disabled={pagination.page === 1}
              onClick={() => fetchOrg(pagination.page - 1)}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            {Array.from({ length: pagination.pages }, (_, i) => i + 1)
              .slice(
                Math.max(0, pagination.page - 3),
                Math.min(pagination.pages, pagination.page + 2)
              )
              .map((num) => (
                <Button
                  key={num}
                  variant={num === pagination.page ? "default" : "ghost"}
                  size="sm"
                  onClick={() => fetchOrg(num)}
                >
                  {num}
                </Button>
              ))}
            <Button
              variant="ghost"
              size="sm"
              disabled={pagination.page === pagination.pages}
              onClick={() => fetchOrg(pagination.page + 1)}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div> */}
      </Card>
      <DeleteDialog
        isOpen={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDelete}
      />
    </div>
  );
}

export default AllOrg;
