import React from "react";
import RoleGuard from "../common/RoleGuard";
import { Coins } from "lucide-react";
import { Button } from "../ui/button";
import { NavUser, Notification } from "./nav-comp";
import { useSelector } from "react-redux";

function Header() {
  const { user } = useSelector((state) => state.authUser);
  return (
    <div className="h-14 w-full px-4 border-b flex justify-between items-center">
      <div></div>
      <div className="flex items-center gap-3">
        <div className="w-full gap-5 flex justify-end items-center">
          <RoleGuard allowRoles={["agent"]}>
            <div className="flex justify-between gap-2">
              <Coins size={20} className="text-yellow-500 " />
              <span className="font-medium text-sm">
                {user?.credit} Credits
              </span>
            </div>
          </RoleGuard>
        </div>
        <RoleGuard allowRoles={["owner"]}>
          <Notification />
        </RoleGuard>
        <NavUser />
      </div>
    </div>
  );
}

export default Header;
