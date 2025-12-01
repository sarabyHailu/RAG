import React, { useState,useContext} from 'react';
import { AuthContext } from '../AuthContext';

import { useNavigate } from 'react-router-dom';
const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState(''); // Correctly declare and initialize errorMessage
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const { login } =useContext (AuthContext); // Access the login function
  const navigate = useNavigate(); 
//   const handleLogin = async () => {
//     try {
//         const response = await fetch('http://localhost:5000/api/auth/login', {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({ email, password }),
//         });
//         const data = await response.json();
//         if (response.ok) {
//             // Save token in local storage or state
//             localStorage.setItem('token', data.token);
//             // Redirect to chat or set authenticated state
//         } else {
//             // Handle error (e.g., show message)
//             console.error(data.message);
//         }
//     } catch (error) {
//         console.error('Error:', error);
//     }
// };
const handleLogin = async (e) => {
  e.preventDefault();
  try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, password }),
      });

      const data = await response.json();
      console.log('Response status:', response.status);  // Log the status code
      console.log('Response data:', data);   
      if (response.ok) {
          // Save token to local storage
          localStorage.setItem('token', data.token);
          setIsAuthenticated(true); // Set authenticated state
          login(data.token); // Call the login function to store the token and update authentication state
          
          navigate('/chat'); // Redirect to chat page
      } else {
          setErrorMessage(data.message);
      }
  } catch (error) {
      setErrorMessage('Something went wrong, please try again.');
      console.error('Error:', error);
  }
};
const handleSignupRedirect = () => {
  navigate('/Signup');  // Navigate to signup page
};
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-lg">
        <h2 className="text-center text-3xl font-extrabold text-gray-900">
          Log in to your account
        </h2>
        <form onSubmit={handleLogin} className="mt-8 space-y-6">
        {errorMessage && <p className="error">{errorMessage}</p>}
          <div className="rounded-md shadow-sm -space-y-px">
            <div>
              <label htmlFor="email-address" className="sr-only">
                Email address
              </label>
              <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Email address"
              />
            </div>
            <div>
              <label htmlFor="password" className="sr-only">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Password"
              />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-sm">
              <a href="#" className="font-medium text-indigo-600 hover:text-indigo-500">
                Forgot your password?
              </a>
            </div>
          </div>
          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Log in
            </button>
          </div>
        </form>
        <div className="mt-6">
          <p className="text-center text-sm text-gray-600">
            Don't have an account?{' '}
            <button
              onClick={handleSignupRedirect}
              className="font-medium text-indigo-600 hover:text-indigo-500"
            >
              Create an account
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
