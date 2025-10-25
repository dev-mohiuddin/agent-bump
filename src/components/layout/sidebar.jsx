import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { sidebarMenu } from "@/assets/constants";
import { textLogo } from "@/assets";
import { useSelector } from "react-redux";
import RoleGuard from "../common/RoleGuard";
import { X, Menu } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

export default function Sidebar() {
  const { user } = useSelector((state) => state.authUser);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const isMobile = useIsMobile()
  const role = user?.role || "user";
  const filteredItemsMenu = sidebarMenu?.filter((item) =>
    item.roles.includes(role)
  );

  useEffect(() => {
    if (isMobile === undefined) {
      return;
    }
    setIsCollapsed(isMobile);
  }, [isMobile]);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          "flex !min-w-20 flex-col h-screen bg-color1 text-white p-4 overflow-y-auto transition-all duration-300 ease-in-out",
          isCollapsed ? "!w-20" : "!w-64"
        )}
      >
        {/* Logo and Toggle Button */}
        <div
          className={cn(
            "flex items-center mb-6",
            isCollapsed ? "justify-center" : "justify-between"
          )}
        >
          {!isCollapsed && (
            <Link to={"/dashboard"} className="flex items-center space-x-2">
              <img className="h-5" src={textLogo} alt="Logo" />
            </Link>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleSidebar}
            className="hover:bg-custom-green-gradient/50 hover:text-white border border-color2/30"
          >
            {isCollapsed ? <Menu size={20} /> : <X size={20} />}
          </Button>
        </div>

        {/* Navigation */}
        <div className="flex-1 flex flex-col gap-4">
          {filteredItemsMenu?.map((item, index) => {
            const content = item.children ? (
              <Accordion
                type="single"
                collapsible
                key={index}
                className="w-full"
              >
                <AccordionItem className="border-0" value={item.label}>
                  <AccordionTrigger
                    className={cn(
                      "hover:bg-color2/10 rounded-md px-3 py-2 flex items-center w-full hover:no-underline",
                      isCollapsed && "justify-center"
                    )}
                  >
                    <div className="flex items-center space-x-3 border">
                      {item.icon}
                      {!isCollapsed && <span>{item.label}</span>}
                    </div>
                  </AccordionTrigger>
                  <AccordionContent
                    className={cn("space-y-2", isCollapsed ? "pl-0" : "pl-9")}
                  >
                    {item.children.map((child, i) => (
                      <NavLink
                        to={child.path}
                        key={i}
                        className={({ isActive }) =>
                          cn(
                            "block px-3 py-1.5 rounded-md hover:bg-color2/10 text-sm",
                            isActive
                              ? "text-[#C6FF5F] font-medium"
                              : "text-white",
                            isCollapsed && "text-center"
                          )
                        }
                      >
                        {isCollapsed ? child.label.charAt(0) : child.label}
                      </NavLink>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            ) : (
              <NavLink
                to={item.path}
                key={index}
                className={({ isActive }) =>
                  cn(
                    "flex items-center space-x-3 px-3 py-2 rounded-md transition-all",
                    isActive
                      ? "bg-custom-green-gradient text-color1"
                      : "hover:bg-color2/10 text-white",
                    isCollapsed && "justify-center"
                  )
                }
              >
                <span className="">{item.icon}</span>
                {!isCollapsed && <span>{item.label}</span>}
              </NavLink>
            );

            // Tooltip শুধুমাত্র কলাপ্সড অবস্থায় যুক্ত হবে
            return isCollapsed ? (
              <Tooltip key={`${item.label}-${index}`}>
                <TooltipTrigger asChild>{content}</TooltipTrigger>
                <TooltipContent side="right">
                  <p>{item.label}</p>
                </TooltipContent>
              </Tooltip>
            ) : (
              content
            );
          })}
        </div>

        <RoleGuard allowRoles={["agent", "org-admin"]}>
          <Card
            className={cn(
              "bg-custom-green-gradient transition-opacity",
              isCollapsed && "opacity-0 h-0 invisible hidden"
            )}
          >
            <CardContent className="flex justify-center items-center flex-col pt-5 gap-5">
              <p className="text-center text-sm text-color1">
                Upgrade to PRO for more leads and custom branding
              </p>
              <Link to={"/subscription"}>
                <Button className="bg-color1 text-color2">Upgrade Now!</Button>
              </Link>
            </CardContent>
          </Card>
        </RoleGuard>
      </aside>
    </TooltipProvider>
  );
}
