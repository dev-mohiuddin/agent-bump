import { useSelector } from "react-redux";

const RoleGuard = ({ children, allowRoles = ["agent"], fallback = null }) => {
  const { isAuthenticated, user } = useSelector((state) => state.authUser);

  if ( !isAuthenticated || !user || !allowRoles.includes(user.role)) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
};

export default RoleGuard;
