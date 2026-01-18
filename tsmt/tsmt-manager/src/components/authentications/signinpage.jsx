import React, { useState } from "react";
import { FiLogIn, FiUser } from "react-icons/fi";
import signinimage from '../../assets/images/signinimage.png';
import logo from '../../assets/images/logo.png';
import { useNavigate } from "react-router-dom";
import axios from 'axios';
import { hosturl } from '../../components/constants/constant'
const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      const response = await axios.post(hosturl + '/admin/staff/login', { email, password, role: "manager" });
      if (response.status === 200) {
        localStorage.setItem("token", response.data.token);
        localStorage.setItem("role", response.data.role);
        localStorage.setItem("name", response.data.name);
        localStorage.setItem("adminId", response.data._id);
        navigate("/dashboard");
      } else {
        setError('Login failed. Please try again.');
      }
    } catch (err) {
      if (err.response) {
        if (err.response.status === 401) {
          setError('Invalid credentials. Please check your email and password.');
        } else {
          setError(`An error occurred: ${err.response.status}. Please try again.`);
        }
      } else if (err.request) {
        setError('No response from server. Please check your internet connection.');
      } else {
        setError('An unexpected error occurred. Please try again later.');
      }
      console.error("Login Error:", err);
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 relative">
      <div className="absolute top-4 left-4 text-black text-sm">
        <img src={logo} alt="Company Logo" className="w-50 h-auto" />
      </div>
      <div className="bg-white shadow-lg overflow-hidden flex">
        <img
          src={signinimage}
          alt="Login Illustration"
          className="w-85 mr-5"
        />
        <div className="w-1/2 flex items-center justify-center p-6 mr-10">
          <div className="w-full max-w-sm">
            <div className="flex justify-center mb-4 text-blue-600 text-4xl">
              <FiUser />
            </div>
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-1">Login to your account</h2>
              <p className="text-sm text-gray-500">Please enter your credentials below.</p>
            </div>
            <form onSubmit={handleLogin}>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Email ID:</label>
                <input
                  type="email"
                  placeholder="Enter your email id"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:border-blue-500"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="mb-6">
                <label className="block text-sm font-medium mb-1">Password:</label>
                <input
                  type="password"
                  placeholder="********"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring focus:border-blue-500"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
              {error && (
                <div className="text-sm text-red-500 text-center mb-4">
                  {error}
                </div>
              )}
              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition flex items-center justify-center gap-2"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="loading loading-spinner"></span>
                ) : (
                  <>
                    <FiLogIn className="text-lg" />
                    Login
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
export default LoginPage;
