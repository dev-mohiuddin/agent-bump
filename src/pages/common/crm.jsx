import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Search, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import LeadsTable from "@/components/common/leads-table";

function CRM() {
  return (
    <div className="container mx-auto py-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-">All Leads</h2>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center relative">
                <Input className="pl-8" placeholder="Search..." />
                <Search className="h-5 w-5 absolute left-2 top-1/2 transform -translate-y-1/2" />
              </div>
              <Select>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Short by : Newest" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Short</SelectLabel>
                    <SelectItem value="Newest">Apple</SelectItem>
                    <SelectItem value="Latest">Banana</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              <Button className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Add New Lead
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <LeadsTable />
        </CardContent>
      </Card>
    </div>
  );
}

export default CRM;
