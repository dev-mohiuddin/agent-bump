import { Outlet } from "react-router-dom";
import { ProtectedRoute , MainLayout} from "@/pages";

const layoutMap = {
  main: MainLayout
};

export const LayoutBasedRoutes = (protectedRoutes) => {
  const layoutGroups = {};

  protectedRoutes.forEach((route) => {
    const layoutKey = route.layout || "main";
    if (!layoutGroups[layoutKey]) layoutGroups[layoutKey] = [];
    layoutGroups[layoutKey].push(route);
  });

  const layoutRoutes = Object.entries(layoutGroups).map(([layoutKey, routes]) => {
    const LayoutComponent = layoutMap[layoutKey];

    return {
      path: "/",
      element: <LayoutComponent />,
      children: routes.map((route) => {
        if (route.children && route.children.length > 0) {
          return {
            path: route.path,
            element: (
              <ProtectedRoute allowedRoles={route.roles}>
                <Outlet />
              </ProtectedRoute>
            ),
            children: route.children.map((child) => {
              const ChildLayout = layoutMap[child.layout || route.layout || "main"];
              if (child.layout && child.layout !== route.layout) {
                return {
                  path: child.path,
                  element: <ChildLayout />,
                  children: [
                    {
                      path: "",
                      element: (
                        <ProtectedRoute allowedRoles={child.roles || route.roles}>
                          {child.element}
                        </ProtectedRoute>
                      ),
                    },
                  ],
                };
              } else {
                return {
                  path: child.path,
                  element: (
                    <ProtectedRoute allowedRoles={child.roles || route.roles}>
                      {child.element}
                    </ProtectedRoute>
                  ),
                };
              }
            }),
          };
        }

        // flat route fallback
        return {
          path: route.path,
          element: (
            <ProtectedRoute allowedRoles={route.roles}>
              <Outlet />
            </ProtectedRoute>
          ),
          children: [
            {
              path: "",
              element: route.element,
            },
          ],
        };
      }),
    };
  });

  return layoutRoutes;
};
