import * as React from "react";
import { LogOut, Bell, FileSpreadsheet } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Button } from "../ui/button";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { useDispatch, useSelector } from "react-redux";
import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import { useNavigate } from "react-router-dom";
import { setUser } from "@/redux/slice/user/auth-user";

export function NavUser() {
  const { user } = useSelector((state) => state.authUser);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleLogout = () => {
    dispatch(setUser({ user: null, isAuthenticated: false }));
    localStorage.removeItem("persist:root");
    localStorage.removeItem("token");
    toast({
      title: "Log out successfully",
    });
    navigate("/auth/login");
  };

  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <div className="cursor-pointer w-9 h-9">
            <Avatar className="w-9 h-9 rounded-lg select-none flex justify-center items-center">
              <AvatarImage
                className="h-9 w-9 object-cover rounded-lg"
                src={
                  user?.photo ||
                  "https://images.ctfassets.net/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=1200&h=992&fl=progressive&q=70&fm=jpg"
                }
                alt={user?.name}
              />
              <AvatarFallback className="bg-primary w-9 h-9 flex justify-center items-center text-white rounded-full">
                {" "}
                {user?.name?.charAt(0) || "U"}
              </AvatarFallback>
            </Avatar>
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="w-[--radix-dropdown-menu-trigger-width] min-w-56 rounded-lg"
          align="start"
          sideOffset={4}
        >
          <div className="p-1 flex flex-col gap-1">
            <DropdownMenuGroup
              className="cursor-pointer"
              onClick={() => navigate("/dashboard/profile")}
            >
              <div className="!ring-0 select-none flex  gap-3 items-center">
                <Avatar className="h-8 w-8 rounded-lg ">
                  <AvatarImage
                    className="h-full w-full rounded-lg object-cover"
                    src={
                      user?.photo ||
                      "https://images.ctfassets.net/h6goo9gw1hh6/2sNZtFAWOdP1lmQ33VwRN3/24e953b920a9cd0ff2e1d587742a2472/1-intro-photo-final.jpg?w=1200&h=992&fl=progressive&q=70&fm=jpg"
                    }
                    alt={user?.name}
                  />
                  <AvatarFallback className="rounded-lg bg-darkGray">
                    {" "}
                    {user?.name?.charAt(0) || "U"}
                  </AvatarFallback>
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-semibold">
                    {user?.name || user?.email}
                  </span>
                  <span className="truncate text-xs capitalize">{user?.role}</span>
                </div>
              </div>
            </DropdownMenuGroup>
            <Separator />
            <DropdownMenuItem className="cursor-pointer" onClick={handleLogout}>
              <LogOut />
              Log out
            </DropdownMenuItem>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
import { messageSeen, setSeen } from "../../redux/slice/notification/notification-slice.js"
import { seenMessage } from "@/api/notification";
export function Notification() {
    const { seen, isLoading, allNotification } = useSelector((state) => state.notification);
    
    const dispatch = useDispatch();
    const navigate = useNavigate();



    function setSeeMessage(item) {
      dispatch(messageSeen(item))

      seenMessage(item?._id).then(data=>{
        navigate("/agents")
      })
    }


      const handlePopoverOpen = (isOpen) => {
      if (isOpen) {
        console.log("Popover opened"); 
        dispatch(setSeen(true))
      }
    };


  return (
    <Popover onOpenChange={handlePopoverOpen}>
      <PopoverTrigger asChild>
        <div className=" relative">
          {
            seen == false && 
            <div> 
              <div className=" absolute top-0 right-0 h-3 w-3 bg-red-600 rounded-md animate-pulse"></div>
            </div>
          }
          
          <Button size="icon" variant="outline">
            <Bell />
          </Button>
        </div>
      </PopoverTrigger>
      <PopoverContent className="w-80">
        <div className="grid gap-4">
          <div className="">
            <h4 className="leading-none font-medium">Notification</h4>
          </div>
          <div className="grid gap-2">
            <div className="space-y-3 ">
              <Separator className="" />
              <div className="flex flex-col rounded-md p-1 justify-between items-center gap-5 text-sm cursor-pointer">

                {
                  allNotification?.map((item, index) => (
                    <div
                      key={index}
                      onClick={()=> setSeeMessage(item)}
                      className=" w-full flex items-center gap-2 py-1 px-2 hover:bg-muted rounded-md"
                    >
                      <div className="bg-muted p-2 rounded-full">
                        <FileSpreadsheet size={20} className="" />
                      </div>
                      <div className="flex flex-col">
                        <h2 className={`flex-shrink-0 ${item?.seen == false ? "font-bold" : ""}`}>{item.title}</h2>
                        <span className="text-xs">{item.message}</span>
                      </div>
                    </div>
                  ))
                }

              </div>
            </div>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
