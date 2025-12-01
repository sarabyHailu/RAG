import React, { createContext, useState, useEffect } from 'react';

// Create a context for authentication
const AuthContext = createContext();

// Define the provider for authentication state
const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if the user is authenticated on app load
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
    setLoading(false); // Finished checking authentication
  }, []);

  const login = (token) => {
    localStorage.setItem('token', token); // Store token in local storage
    setIsAuthenticated(true); // Set authenticated to true
  };

  const logout = () => {
    localStorage.removeItem('token'); // Remove token from local storage
    setIsAuthenticated(false); // Set authenticated to false
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export { AuthContext, AuthProvider };
