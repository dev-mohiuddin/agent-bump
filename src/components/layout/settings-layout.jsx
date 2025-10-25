import React from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Plus } from "lucide-react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";
import { Outlet } from "react-router-dom";

function SettingsLayout({ children }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { toast } = useToast();

  return (
    <div className="w-full h-screen container mt-5 flex">
      {/* Sidebar */}
      <div className="w-72 mr-8">
        <div className="space-y-2">
          <Button
            variant="secondary"
            className="w-full justify-start bg-color1 text-white hover:bg-green-800"
          >
            Profile Settings
          </Button>
          <Button
            variant="ghost"
            className="w-full !bg-white dark:!bg-stone-800 justify-start"
          >
            Subscription & Billing
          </Button>
          <Button
            variant="ghost"
            className="w-full !bg-white dark:!bg-stone-800 justify-start"
          >
            Branding & Blog Personalization
          </Button>
          <Button
            variant="ghost"
            className="w-full !bg-white dark:!bg-stone-800 justify-start"
          >
            Lead Notification Preferences
          </Button>
          <Button
            variant="ghost"
            className="w-full !bg-white dark:!bg-stone-800 justify-start"
          >
            Email/SMS Sender Settings
          </Button>
          <Button
            variant="ghost"
            className="w-full !bg-white dark:!bg-stone-800 justify-start"
          >
            Security & Account
          </Button>
        </div>
      </div>
      <div className="flex-1 bg-color4 dark:bg-black overflow-y-auto ">
        {children || <Outlet />}
      </div>
    </div>
  );
}

export default SettingsLayout;
