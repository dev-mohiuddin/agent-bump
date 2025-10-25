// layout : src/components/Layout
import MainLayout from "@/components/layout/main-layout";
import ProtectedRoute from "@/components/common/protected-route";

// pages/index.js
import CreateAccount from "@/pages/auth/CreateAccount";
import ForgotPassword from "@/pages/auth/ForgotPassword";
import Login from "@/pages/auth/Login";
import ResetPassword from "@/pages/auth/ResetPassword";
import Dashboard from "./common/dashboard";
import NotFound from "./common/not-found";
import Customers from "./agent/customers";
import UnauthorizedPage from "./common/unauthorized";
import CreateBlog2 from "./common/create-blog2";
import AddCustomer from "./agent/add-customer";
import UpdateCustomer from "./agent/update-customer";
import CRM from "./common/crm";
import Home from "./common/home";
import Settings from "./common/settings";
import Agents from "./org/org-user";
import AddAgent from "./org/add-org-user";
import AddOrg from "./org/add-org";
import AllOrg from "./org/allOrg";
import AllOwner from "./owner/all-owner";
import OrgUser from "./org/org-user";
import AddSuperAdmin from "./owner/add-super-admin";
import TermsAndConditions from "./common/TermsAndConditions";
import PaymentSuccess from "./common/payment-success";
import PaymentFailed from "./common/payment-failed";
import OtpValidation from "./auth/otp-validation";
import Subscription from "./agent/subscription";
import CreatePackage from "./owner/create-package";
import Packages from "./owner/packages";
import ValidationForgotPassword from "./auth/validation-forgot-password";
import BlogHistory from "./common/blog-history";
import ViewSingleBlog from "./common/view-single-blog";
import UpdateOrg from "./org/update-org";
import UpdateOrgUser from "./org/update-org-user";
import UpdateAgent from "./agent/update-agent";
import UpdatePackage from "./owner/update-package";
import LivePreview from "./common/LivePreview";
import OverrideLogs from "./owner/OverrideLogs";

export {
  CreateAccount,
  ForgotPassword,
  Login,
  ResetPassword,
  MainLayout,
  Dashboard,
  NotFound,
  Customers,
  CreateBlog2,
  UnauthorizedPage,
  ProtectedRoute,
  AddCustomer,
  UpdateCustomer,
  CRM,
  Home,
  Settings,
  Agents,
  AddAgent,
  UpdateAgent,
  AddOrg,
  AllOrg,
  AllOwner,
  OrgUser,
  AddSuperAdmin,
  TermsAndConditions,
  PaymentSuccess,
  PaymentFailed,
  OtpValidation,
  Subscription,
  CreatePackage,
  Packages,
  ValidationForgotPassword,
  BlogHistory,
  ViewSingleBlog,
  UpdateOrg,
  UpdateOrgUser,
  UpdatePackage,
  LivePreview,
  OverrideLogs
};
