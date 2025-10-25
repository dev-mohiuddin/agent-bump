import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import TableSkeleton from "@/components/loading/table-skeleton";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { deleteUser } from "@/api/org";
import {
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Plus,
  Upload,
} from "lucide-react";

import { searchAgent } from "@/api/agent";
import { Link, useNavigate } from "react-router-dom";

import DeleteDialog from "@/components/common/delete-dialog";
import AgentStatusDialog from "@/components/agent/agent-status-update-dialog";
import AgentCreditDialog from "@/components/agent/agent-credit-update-dialog";
import Pagination from "@/components/common/Pagination";

function Customers() {
  const { toast } = useToast();
  const [tab, setTab] = useState("all");
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [selectedRows, setSelectedRows] = useState([]);
  const [agents, setAgents] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit:5, total: 1 });
  const [loading, setLoading] = useState(false);
  const [agentStatusModal, setAgentStatusModal] = useState(false);
  const [agentCreditModal, setAgentCreditModal] = useState(false);
  const [activeAgent, setActiveAgent] = useState({});
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleCheckboxChange = (index) => {
    setSelectedRows((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };


  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      const res = await deleteUser(deleteId);
      if (res.status) {
        toast({
          title: res.message,
        });
        setAgents((prev) => prev.filter((item) => item._id !== deleteId));
      } else {
        toast({
          title: res.message,
        });
      }
    } catch (error) {
      console.error("Delete error:", error);
    }
  };


    const searchAgents = async (query, pagination) => {
    setLoading(true);
    try {
      const res = await searchAgent(query, pagination);
      console.log(res);
      if (res.status) {
        setAgents(res.data || []);

        setPagination({...pagination, total:res?.total})
      } else {
        toast({
          title: res.message || "Failed to load agents",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("Error loading agents:", error);
    } finally {
      setLoading(false);
    }
  };


  useEffect(()=>{

    searchAgents(query, pagination);

  }, [query, pagination.page]);


  function paginate(page){
    setPagination({...pagination, page})
  }


  return (
    <div className="container py-4">
      <Card className="p-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList>
              <TabsTrigger value="all">All Agents</TabsTrigger>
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
            <Link to="/agents/add">
              <Button>
                <Plus /> Add Agent
              </Button>
            </Link>
          </div>
        </div>

        {/* Filter/Search */}
        <div className="flex items-center space-x-4 mb-4">
          <Button variant="outline">Filter</Button>
          <Input onChange={(e)=>{ setQuery(e.target.value)}} className="w-72" placeholder="Search agent..." />
        </div>

        {/* Table */}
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
                    <th className="p-2">Agent</th>
                    <th className="p-2">Email</th>
                    <th className="p-2">Phone</th>
                    <th className="p-2">Role</th>
                    <th className="p-2">Status</th>
                    <th className="p-2">Total Blog</th>
                    <th className="p-2">Credit</th>
                     <th className="p-2">Organization</th>
                     <th className="p-2">Last Login</th>
                    <th className="p-2">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {agents?.map((agent, index) => (
                    <tr
                      key={agent._id}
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
                          src={agent.photo}
                          alt="avatar"
                          className="w-8 h-8 rounded-full"
                        />
                        {agent.name}
                      </td>
                      <td className="p-2">{agent.email}</td>
                      <td className="p-2">{agent.phone}</td>
                      <td className="p-2 capitalize">{agent.role}</td>
                      <td className="p-2">
                        <Badge
                          variant={agent.isActive ? "success" : "destructive"}
                        >
                          {agent.isActive ? "Active" : "Inactive"}
                        </Badge>
                      </td>
                      <td className="p-2 text-center">{agent.totalBlog}</td>
                      <td className="p-2 text-center">{agent.credit}</td>
                      <td className="p-2">
                        {agent?.organization?.companyName}
                      </td>
                      <td className="p-2">
                        {agent.lastLogin? new Date(agent.lastLogin).toLocaleString():"N/A"}
                      </td>

                      <td className="p-2">
                        <Popover>
                          <PopoverTrigger asChild>
                            <Button size="icon" variant="ghost">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-36">
                            <div>
                              <Button
                                variant="ghost"
                                className="w-full justify-start"
                              >
                                View
                              </Button>

                              <Button
                                onClick={() => {
                                  navigate(`/agents/edit/${agent._id}`, {
                                    state: { agent },
                                  });
                                }}
                                variant="ghost"
                                className="w-full justify-start"
                              >
                                Edit
                              </Button>

                              <Button
                                onClick={() => {
                                  setDeleteId(agent._id);
                                  setDeleteDialogOpen(true);
                                }}
                                variant="ghost"
                                className="w-full justify-start text-red-500"
                              >
                                Delete
                              </Button>
                              <Button
                                onClick={() => {
                                  setActiveAgent(agent);
                                  setAgentStatusModal(true);
                                }}
                                variant="ghost"
                                className={`w-full justify-start ${
                                  !!agent.isActive == true
                                    ? "text-amber-600"
                                    : "text-green-600"
                                }  `}
                              >
                                {!!agent.isActive == true
                                  ? "Make Inactive"
                                  : "Make Active"}
                              </Button>

                              <Button
                                onClick={() => {
                                  setActiveAgent(agent);
                                  setAgentCreditModal(true);
                                }}
                                variant="ghost"
                                className={`w-full justify-start text-cyan-500  `}
                              >
                                Update Credit
                              </Button>
                            </div>
                          </PopoverContent>
                        </Popover>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {agents?.length === 0 && (
                <div className="h-20 justify-center items-center flex">
                  No data avilable
                </div>
              )}
            </>
          )}
        </div>

        {/* Pagination */}
          <Pagination pagination={pagination} paginate={paginate} />
      </Card>

      <DeleteDialog
        isOpen={deleteDialogOpen}
        onClose={() => setDeleteDialogOpen(false)}
        onConfirm={handleDelete}
      />

      <AgentStatusDialog
        isOpen={agentStatusModal}
        onClose={(v) => setAgentStatusModal(v)}
        activeAgent={activeAgent}
        fetchAgent={searchAgent}
      />
      <AgentCreditDialog
        isOpen={agentCreditModal}
        onClose={(v) => setAgentCreditModal(v)}
        activeAgent={activeAgent}
        fetchAgent={searchAgent}
      />
    </div>
  );
}

export default Customers;
