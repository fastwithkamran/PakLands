import { Navigate } from "react-router";
import { useSelector } from "react-redux";
import toast from "react-hot-toast";

const ProtectedRoute = ({ children }) => {
  const { currentUser } = useSelector((state) => state.user);

  if (currentUser === null) {
    toast.error("You Must Login First");
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
