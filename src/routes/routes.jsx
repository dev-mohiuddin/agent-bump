import { ProtectedRoute } from "@/pages/index";
import { protectedRoutes, publicRoutes } from "./route-config";
import { Outlet } from "react-router-dom";
import { MainLayout } from "@/pages";
import { LayoutBasedRoutes } from "./generate-layout";

export const routes = [
  // public route
  ...publicRoutes,
  ...LayoutBasedRoutes(protectedRoutes),

  // Dynamic protected routes
  // {
  //   path: "/",
  //   element: <MainLayout />,
  //   children: protectedRoutes?.map((route) => ({
  //     path: route.path,
  //     element: (
  //       <ProtectedRoute allowedRoles={route.roles}>
  //         <Outlet />
  //       </ProtectedRoute>
  //     ),
  //     children: [
  //       {
  //         path: "",
  //         element: route.element,
  //       },
  //     ],
  //   })),
  // },
];
