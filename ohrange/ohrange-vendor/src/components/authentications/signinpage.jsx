import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import groceryLeft from '../../assets/images/groceryimage.png';
import { hosturl } from '../constants/constant';

export default function Login() {
  const navigate = useNavigate();

  // Form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await axios.post(`${hosturl}/vendor/auth/login`, {
        email,
        password,
      });

      // Example: save token if returned
      const { message, token, vendor } = response.data;

      localStorage.setItem('vendorId', vendor.id);
      localStorage.setItem('vendorName', vendor.username);
      localStorage.setItem('vendorEmail', vendor.email);
      localStorage.setItem('vendorToken', token);
      navigate('/dashboard');
    } catch (err) {
      const msg =
        err.response?.data?.message || 'Login failed. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-green-500 to-green-100 flex items-center justify-center overflow-hidden">
      {/* Main Login Card */}
      <div className="bg-white shadow-xl rounded-lg flex w-full max-w-2xl z-10 overflow-hidden">
        {/* Left Side - Form */}
        <div className="w-full md:w-lg p-8 space-y-6">
          <h2 className="text-2xl font-bold text-center">Login</h2>

          <div className="space-y-5">
            <label className="form-control w-full">
              <div className="label">
                <span className="label-text font-semibold">Email</span>
              </div>
              <input
                type="email"
                placeholder="you@example.com"
                className="input input-bordered w-full"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>

            <label className="form-control w-full">
              <div className="label">
                <span className="label-text font-semibold">Password</span>
              </div>
              <input
                type="password"
                className="input input-bordered w-full"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>

            {error && (
              <p className="text-red-500 text-sm font-medium">{error}</p>
            )}
          </div>

          <div className="flex flex-col gap-3 mt-4 text-sm">
            <button
              className="btn btn-success w-full"
              onClick={handleLogin}
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>

            <div className="flex justify-between w-full text-sm">
              <span className="text-green-600 hover:underline cursor-pointer" onClick={() => navigate('/register')}>
                Register
              </span>
              <span onClick={()=> navigate('/forgot-password')} className="text-green-600 hover:underline cursor-pointer">
                Forgot Password?
              </span>
            </div>
          </div>

        </div>

        {/* Right Side - Grocery Image inside card */}
        <div className="hidden md:block md:w-1/3 bg-cover bg-no-repeat bg-center relative mt-45">
          <img
            src={groceryLeft}
            alt="Grocery"
            className="object-contain w-full h-full transform -scale-x-100"
          />
        </div>
      </div>

      {/* Decorative Left Background Image */}
      <img
        src={groceryLeft}
        alt="Decorative Vegetables"
        className="absolute bottom-0 left-0 w-60 md:w-72 lg:w-80 opacity-80 z-0"
      />
    </div>
  );
}
