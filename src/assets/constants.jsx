import {
  Home,
  Pen,
  Users2,
  Zap,
  LineChart,
  Settings,
  DollarSign,
  Grid2X2,
  PackageOpen,
  FileClock,
  History,
} from "lucide-react";

export const sidebarMenu = [
  {
    label: "Dashboard",
    icon: <Home size={20} />,
    path: "/dashboard",
    roles: ["owner", "org-admin", "agent"],
  },
  {
    label: "Agents",
    icon: <Users2 size={20} />,
    path: "/agents",
    roles: ["org-admin"],
  },
  {
    label: "Organization",
    icon: <Grid2X2 size={20} />,
    path: "/organization",
    roles: ["owner"],
  },
  {
    label: "ORG Admin",
    icon: <Users2 size={20} />,
    path: "/org-user",
    roles: ["owner"],
  },
  {
    label: "Agents",
    icon: <Users2 size={20} />,
    path: "/agents",
    roles: ["owner"],
  },
  {
    label: "Super Admin",
    icon: <Users2 size={20} />,
    path: "/super-admin",
    roles: ["owner"],
  },
  {
    label: "Create Blog",
    icon: <Pen size={20} />,
    path: "/create-blog",
    roles: ["agent"],
  },
  {
    label: "Blog History",
    icon: <History size={20} />,
    path: "/blog-history",
    roles: ["agent", "owner"],
  },
  {
    label: "CRM",
    icon: <Users2 size={20} />,
    path: "/crm",
    roles: [],
  },
  {
    label: "Campaigns",
    icon: <Zap size={20} />,
    roles: [],
    children: [
      { label: "Email", path: "/campaigns/email" },
      { label: "SMS", path: "/campaigns/sms" },
    ],
  },
  {
    label: "Analytics",
    icon: <LineChart size={20} />,
    path: "/analytics",
    roles: [],
  },
  {
    label: "Package",
    icon: <PackageOpen size={20} />,
    path: "/package",
    roles: ["owner"],
  },
  {
    label: "Logs",
    icon: <FileClock size={20} />,
    path: "/logs",
    roles: ["owner"],
  },
  {
    label: "Subscription",
    icon: <DollarSign size={20} />,
    path: "/subscription",
    roles: ["agent"],
  },
  {
    label: "Settings",
    icon: <Settings size={20} />,
    path: "/settings",
    roles: ["owner", "org-admin", "agent"],
  },
];
