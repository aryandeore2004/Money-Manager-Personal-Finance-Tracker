import { useContext, useEffect } from "react";
import PropTypes from "prop-types";
import { Navigate, useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext.jsx";
import {
  clearSession,
  getTokenExpiryTime,
  isTokenValid,
} from "../util/auth.js";

// Only lets logged-in users in, and logs them out automatically when the token expires.
const ProtectedRoute = ({ children }) => {
  const navigate = useNavigate();
  const { clearUser } = useContext(AppContext);
  const valid = isTokenValid();

  useEffect(() => {
    if (!valid) return;

    const msLeft = getTokenExpiryTime() - Date.now();
    const timer = setTimeout(() => {
      clearSession(true);
      clearUser();
      navigate("/login", { replace: true });
    }, msLeft);

    return () => clearTimeout(timer);
  }, [valid, navigate, clearUser]);

  if (!valid) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

ProtectedRoute.propTypes = {
  children: PropTypes.node.isRequired,
};

export default ProtectedRoute;
