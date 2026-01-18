import React, { useState } from "react";
import { FiLogIn, FiUser, FiMail, FiLock, FiEye, FiEyeOff } from "react-icons/fi";
import signinimage from '../../assets/images/signinimage.png';
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { hosturl } from "../constants/constant";

const LoginPage = () => {
  const [userType, setUserType] = useState("client"); // "client" or "staff"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // State to toggle password visibility
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill in all fields.");
      return;
    }

    setLoading(true);
    try {
      const url =
        userType === "client"
          ? "/client/auth/login"
          : "/client/staff/login";

      const response = await axios.post(hosturl + url, { email, password });

      if (response.status === 200) {
        const { token, client, staff } = response.data;

        localStorage.setItem("token", token);
        if (userType === "client") {
          localStorage.setItem("clientId", client?._id);
          localStorage.setItem("name", client?.name);
          localStorage.setItem("role", client?.role);
        } else {
          localStorage.setItem("clientId", staff?.clientId);
          localStorage.setItem("name", staff?.name);
          localStorage.setItem("role", staff?.role);
          localStorage.setItem("staffId", staff?._id);
        }

        navigate("/dashboard");
      } else {
        alert("Login failed.");
      }
    } catch (error) {
      alert(error?.response?.data?.message || "Login failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-100 relative px-4">
      {/* Company Header */}
      <div className="absolute top-4 left-4 text-black dark:text-black text-sm">
        <div className="font-semibold">T. Sriram, Mehta & Tadimalla</div>
        <div>Chartered Accountants</div>
      </div>

      {/* Card */}
      <div className="bg-white shadow-lg rounded-lg flex overflow-hidden w-full max-w-3xl">
        {/* Image Section */}
        <div className="w-[45%] bg-blue-600 md:flex hidden items-center justify-center">
          <img src={signinimage} alt="Login Illustration" className="w-full h-full object-cover" />
        </div>

        {/* Form Section */}
        <div className="w-full md:w-[55%] p-6 flex flex-col justify-center">
          <div className="flex justify-center mb-3 text-blue-600 text-3xl">
            <FiUser />
          </div>

          <div className="text-center mb-5">
            <h2 className="text-xl font-semibold text-gray-800">Login to your account</h2>
            <p className="text-xs text-gray-500 mt-1">Please enter your credentials below.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3 text-sm">
            {/* User Type Selector */}
            <div>
              <label className="block mb-1 font-medium text-gray-800">Login As:</label>
              <select
                value={userType}
                onChange={(e) => setUserType(e.target.value)}
                className="select select-bordered w-full text-gray-800 bg-white"
              >
                <option value="client">Client</option>
                <option value="staff">Staff</option>
              </select>
            </div>

            {/* Email */}
            <div>
              <label className="block mb-1 font-medium text-gray-800">Email ID:</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-gray-400 text-sm">
                  <FiMail />
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email id"
                  className="pl-9 pr-3 py-2 w-full border border-gray-300 rounded-md text-sm focus:outline-none focus:border-blue-500 text-gray-800 bg-white"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block mb-1 font-medium text-gray-800">Password:</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-gray-400 text-sm">
                  <FiLock />
                </span>
                <input
                  type={showPassword ? "text" : "password"} // Dynamically change type
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="pl-9 pr-10 py-2 w-full border border-gray-300 rounded-md text-sm focus:outline-none focus:border-blue-500 text-gray-800 bg-white"
                />
                <span
                  className="absolute right-3 top-2.5 text-gray-400 text-sm cursor-pointer"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </span>
              </div>
              <div className="text-right mt-1">
                <Link to="/forgot-password" className="text-xs text-blue-500 hover:underline">
                  Forgot Password?
                </Link>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 bg-blue-600 text-white py-2 rounded-md text-sm hover:bg-blue-700 transition flex justify-center items-center gap-2"
            >
              <FiLogIn className="text-base" />
              {loading ? "Logging in..." : "Login"}
            </button>

            {/* Signup */}
            <p className="text-center text-xs text-gray-500 mt-3">
              Don’t have an account?{" "}
              <Link to="/register" className="text-blue-500 hover:underline">
                Sign up
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
