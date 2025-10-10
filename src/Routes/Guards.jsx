import { useContext } from "react"
import { Navigate } from "react-router-dom"
import { UserTokenContext } from "../store/UserContext"

export const ProtectedRoute = ({ children }) => {
  const { userLog } = useContext(UserTokenContext);
  return userLog ? children : <Navigate to="/login" replace />;
};

export const PublicOnlyRoute = ({ children }) => {
  const { userLog } = useContext(UserTokenContext);
  return userLog ? <Navigate to="/profile" replace /> : children;
};