// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Signup from './pages/Signup';
// import Login from './pages/Login';
// import Chat from './pages/Chat';
// // import './tailwind.css';

// function App() {
//   return (
//     <Router>
//       <Routes>
        
//         <Route path="/" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/chat" element={<Chat />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login'; // Your login component
import Signup from './pages/Signup'; // Your signup component
import Chat from './pages/Chat'; // Chat component
import { useEffect, useState } from 'react';
import { AuthProvider } from './AuthContext';
import PrivateRoute from './components/PrivateRoute';
const App = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    // useEffect(() => {
    //     const token = localStorage.getItem('token');
    //     if (token) {
    //         setIsAuthenticated(true);
    //     }
    // }, []);

    // const ProtectedRoute = ({ children }) => {
    //     return isAuthenticated ? children : <Navigate to="/login" />;
    // };

    return (
      <AuthProvider>
        <Router>
            <Routes>

                <Route path="/" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
                <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} />} />
                <Route path="/signup" element={<Signup />} />
                {/* <Route
                    path="/chat"
                    element={
                        <ProtectedRoute>
                            <Chat />
                        </ProtectedRoute>
                    }
                /> */}
                <Route path="/chat" element={<PrivateRoute><Chat /></PrivateRoute>} />
                
            </Routes>
        </Router>
        </AuthProvider>
    );
};

export default App;
