import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../AuthContext';

const PrivateRoute = ({ children }) => {
  const { isAuthenticated, loading } = useContext(AuthContext);

  if (loading) return <p>Loading...</p>;

  // Redirect to login if the user is not authenticated
  return isAuthenticated ? children : <Navigate to="/login" />;
};

export default PrivateRoute;
