import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ role, allowedRole, children }) => {
  console.log("got role: " + role);
    if (!role) {
    return <Navigate to="/404" replace />;
  }
  if (role !== allowedRole) {
    return <Navigate to="/404" replace />;
  }
  return children;
};

export default ProtectedRoute;
