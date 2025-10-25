// config/routeConfig.js

import {
  Dashboard,
  Customers,
  AddCustomer,
  UpdateAgent,
  AddAgent,
  AddOrg,
  AllOrg,
  OrgUser,
  AllOwner,
  AddSuperAdmin,
  CreateBlog2,
  CRM,
  Settings,
  CreatePackage,
  Packages,
  UpdatePackage,
  BlogHistory,
  ViewSingleBlog,
  UpdateOrg,
  UpdateOrgUser,
  PaymentSuccess,
  PaymentFailed,
  Subscription,
  OverrideLogs,
  Login,
  CreateAccount,
  ForgotPassword,
  ResetPassword,
  ValidationForgotPassword,
  OtpValidation,
  NotFound,
  UnauthorizedPage,
  TermsAndConditions,
  Home,
  LivePreview,
} from "@/pages";

export const publicRoutes = [
  { path: "/", element: <Home /> },
  { path: "/auth/login", element: <Login /> },
  { path: "/auth/register", element: <CreateAccount /> },
  { path: "/auth/forgot-password", element: <ForgotPassword /> },
  {
    path: "/auth/reset-password/validation",
    element: <ValidationForgotPassword />,
  },
  { path: "/auth/otp", element: <OtpValidation /> },
  { path: "/auth/reset-password", element: <ResetPassword /> },
  { path: "/terms-conditions", element: <TermsAndConditions /> },
  { path: "/preview", element: <LivePreview /> },
  { path: "/unauthorized", element: <UnauthorizedPage /> },
  { path: "*", element: <NotFound /> },
];

export const protectedRoutes = [
  {
    path: "dashboard",
    element: <Dashboard />,
    roles: ["owner", "org-admin", "agent"],
    layout: "main",
  },
  {
    path: "agents",
    element: <Customers />,
    roles: ["owner", "org-admin"],
    layout: "main",
  },
  {
    path: "agents/add",
    element: <AddCustomer />,
    roles: ["owner", "org-admin"],
    layout: "main",
  },
  {
    path: "agents/edit/:id",
    element: <UpdateAgent />,
    roles: ["owner", "org-admin"],
    layout: "main",
  },
  {
    path: "organization",
    element: <AllOrg />,
    roles: ["owner"],
    layout: "main",
  },
  {
    path: "organization/add",
    element: <AddOrg />,
    roles: ["owner"],
    layout: "main",
  },
  {
    path: "organization/edit/:id",
    element: <UpdateOrg />,
    roles: ["owner"],
    layout: "main",
  },
  {
    path: "org-user",
    element: <OrgUser />,
    roles: ["owner"],
    layout: "main",
  },
  {
    path: "org-user/add",
    element: <AddAgent />,
    roles: ["owner"],
    layout: "main",
  },
  {
    path: "org-user/edit/:id",
    element: <UpdateOrgUser />,
    roles: ["owner"],
    layout: "main",
  },
  {
    path: "super-admin",
    element: <AllOwner />,
    roles: ["owner"],
    layout: "main",
  },
  {
    path: "super-admin/add",
    element: <AddSuperAdmin />,
    roles: ["owner"],
    layout: "main",
  },
  {
    path: "create-blog",
    element: <CreateBlog2 />,
    roles: ["agent"],
    layout: "main",
  },
  {
    path: "crm",
    element: <CRM />,
    roles: ["agent"],
    layout: "main",
  },
  {
    path: "settings",
    element: <Settings />,
    roles: ["owner", "org-admin", "agent"],
    layout: "main",
  },
  {
    path: "package",
    element: <Packages />,
    roles: ["owner"],
    layout: "main",
  },
  {
    path: "package/add",
    element: <CreatePackage />,
    roles: ["owner"],
    layout: "main",
  },
  {
    path: "package/edit/:id",
    element: <UpdatePackage />,
    roles: ["owner"],
    layout: "main",
  },
  {
    path: "blog-history",
    element: <BlogHistory />,
    roles: ["agent", "owner"],
    layout: "main",
  },
  {
    path: "blog-history/view-single-blog/:id",
    element: <ViewSingleBlog />,
    roles: ["agent", "owner"],
    layout: "main",
  },
  {
    path: "payment/success",
    element: <PaymentSuccess />,
    roles: ["org-admin", "agent"],
    layout: "main",
  },
  {
    path: "payment/cancel",
    element: <PaymentFailed />,
    roles: ["org-admin", "agent"],
    layout: "main",
  },
  {
    path: "subscription",
    element: <Subscription />,
    roles: ["agent"],
    layout: "main",
  },
  {
    path: "logs",
    element: <OverrideLogs />,
    roles: ["owner"],
    layout: "main",
  },
];

// how to use childern
// {
//   path: "settings",
//   layout: "main",
//   roles: ["owner", "agent", "org-admin"],
//   children: [
//     {
//       path: "", // /settings
//       element: <Settings />,
//       roles: ["owner", "agent", "org-admin"], // same as parent
//     },
//     {
//       path: "profile", // /settings/profile
//       element: <ProfileSettings />,
//       roles: ["owner", "agent"],
//     },
//     {
//       path: "security",
//       element: <SecuritySettings />,
//       roles: ["org-admin"], //
//     },
//   ],
// }

// {
//   path: "dashboard",
//   roles: ["owner", "agent"],
//   layout: "main",
//   children: [
//     {
//       path: "stats",
//       element: <StatsPage />,
//       roles: ["owner"],
//       layout: "admin", // child এর আলাদা layout
//     },
//     {
//       path: "reports",
//       element: <ReportsPage />,
//       roles: ["agent"],
//       // child এর জন্য default parent layout নেওয়া হবে যদি layout না থাকে
//     },
//   ],
// },
