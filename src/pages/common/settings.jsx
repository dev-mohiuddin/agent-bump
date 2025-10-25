import React from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import SettingsLayout from "@/components/layout/settings-layout";

function Settings() {
  return (
    <SettingsLayout>
      <div className="">
        {/* Main Content */}
        <Card className="flex-1 p-8">
          <h2 className="text-lg font-semibold mb-6">Profile Settings</h2>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label>Full Name</Label>
                <Input placeholder="First" />
              </div>
              <div className="pt-6">
                <Input placeholder="Last" />
              </div>
            </div>

            <div className="space-y-1">
              <Label>Email</Label>
              <Input type="email" defaultValue="agentbump@gmail.com" disabled />
            </div>

            <div className="space-y-1">
              <Label>Phone</Label>
              <Input placeholder="+1 (123) - 123 - 1234" />
            </div>

            <div className="space-y-1">
              <Label>Business name / Brokerage</Label>
              <Input placeholder="Business name" />
            </div>

            <div className="flex justify-end space-x-4 pt-4">
              <Button variant="outline">Cancel</Button>
              <Button className="bg-color1 text-white">Save</Button>
            </div>
          </div>
        </Card>
      </div>
    </SettingsLayout>
  );
}

export default Settings;
