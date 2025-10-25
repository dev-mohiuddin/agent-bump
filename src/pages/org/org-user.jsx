import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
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
import { getAllOrgAdmin, deleteUser } from "@/api/org";
import TableSkeleton from "@/components/loading/table-skeleton";
import DeleteDialog from "@/components/common/delete-dialog";
import { useToast } from "@/hooks/use-toast";

function OrgUser() {
  const { toast } = useToast();
  const [tab, setTab] = useState("all");
  const [selectedRows, setSelectedRows] = useState([]);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [orgAdmin, setOrgAdmin] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const [pagination, setPagination] = useState({
    page: 1,
    totalPages: 1,
  });

  const handleCheckboxChange = (index) => {
    setSelectedRows((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const fetchOrgAdmin = async (page = 1) => {
    try {
      setLoading(true);
      const res = await getAllOrgAdmin(); // if pagination supported by backend
      if (res.status) {
        setOrgAdmin(res.data);
        setPagination({
          page: res.page,
          totalPages: res.totalPages,
        });
      }
    } catch (error) {
      console.error("Failed to fetch org-admins", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrgAdmin();
  }, []);

  const handlePageChange = (page) => {
    if (page < 1 || page > pagination.totalPages) return;
    fetchOrgAdmin(page);
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      const res = await deleteUser(deleteId);
      if (res.status) {
        toast({
          title: res.message,
        });
        setOrgAdmin((prev) => prev.filter((item) => item._id !== deleteId));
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
          <Tabs value={tab} onValueChange={setTab} className="space-x-2">
            <TabsList>
              <TabsTrigger value="all">All Organization Users</TabsTrigger>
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
              <Upload />
              Export
            </Button>
            <Link to="/org-user/add">
              <Button>
                <Plus /> Add ORG user
              </Button>
            </Link>
          </div>
        </div>

        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline">Filter</Button>
          <Input className="w-72" placeholder="Search organization user..." />
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <TableSkeleton />
          ) : (
            <>
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-gray-500 border-b">
                    {/* <th className="p-2">
                      <input type="checkbox" disabled />
                    </th> */}
                    <th className="p-2">User</th>
                    <th className="p-2">Email</th>
                    <th className="p-2">Phone</th>
                    <th className="p-2">Role</th>
                    <th className="p-2">Organization</th>
                    <th className="p-2">Status</th>
                    <th className="p-2">Last Login</th>
                    <th className="p-2">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {orgAdmin?.map((user, index) => (
                    <tr
                      key={user._id}
                      className="border-b hover:bg-stone-200 dark:hover:bg-stone-800"
                    >
                      {/* <td className="p-2">
                        <input
                          type="checkbox"
                          checked={selectedRows.includes(index)}
                          onChange={() => handleCheckboxChange(index)}
                        />
                      </td> */}
                      <td className="p-2 flex items-center gap-2 font-medium">
                        <img
                          src={user.photo}
                          alt="avatar"
                          className="w-8 h-8 rounded-full"
                        />
                        {user.name}
                      </td>
                      <td className="p-2">{user.email}</td>
                      <td className="p-2">{user.phone}</td>
                      <td className="p-2 capitalize">{user.role}</td>
                      <td className="p-2">{user?.organization?.companyName}</td>
                      <td className="p-2">
                        <Badge
                          variant={user.isActive ? "success" : "destructive"}
                        >
                          {user.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </td>
                      <td className="p-2">
                        {user.lastLogin? new Date(user.lastLogin).toLocaleString():"N/A"}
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
                                  navigate(`/org-user/edit/${user._id}`, {
                                    state: { user },
                                  });
                                }}
                                variant="ghost"
                                className="w-full justify-start"
                              >
                                Edit
                              </Button>

                              <Button
                                onClick={() => {
                                  setDeleteId(user._id);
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
              {orgAdmin?.length === 0 && (
                <div className="h-20 justify-center items-center flex">
                  No data avilable
                </div>
              )}
            </>
          )}
        </div>

        {/* Pagination */}
        {/* <div className="flex justify-between items-center mt-4">
          <div className="text-sm text-muted-foreground">
            Page {pagination.page} of {pagination.totalPages}
          </div>
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handlePageChange(pagination.page - 1)}
              disabled={pagination.page === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
              .slice(
                Math.max(0, pagination.page - 3),
                Math.min(pagination.totalPages, pagination.page + 2)
              )
              .map((num) => (
                <Button
                  key={num}
                  onClick={() => handlePageChange(num)}
                  variant={num === pagination.page ? "default" : "ghost"}
                  size="sm"
                >
                  {num}
                </Button>
              ))}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handlePageChange(pagination.page + 1)}
              disabled={pagination.page === pagination.totalPages}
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

export default OrgUser;
