import React, { useEffect, useState } from 'react'
import { useHistory, Link } from 'react-router-dom'
import { Label, Input, Button, Select } from '@windmill/react-ui'
import { toast } from 'react-toastify'
import axios from 'axios'
import { SERVER } from '../constant/constant'
import LoginImage from '../assets/img/login-illustration.png'
import { FiEye, FiEyeOff } from 'react-icons/fi'

function Login() {
  const [role, setRole] = useState('Hospital')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [forgotEmail, setForgotEmail] = useState('')
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!role || !email || !password) {
      toast.error('Please fill in all fields.')
      return
    }

    try {
      const response = await axios.post(`${SERVER}/v1/hospital/auth/login`, {
        role,
        emailOrPhoneNumber: email,
        password,
      })

      if (response.status === 200) {
        toast.success('Login successful!')
        localStorage.setItem('type', role)
        localStorage.setItem('accessToken', response.data.accessToken)
        localStorage.setItem('hospitalId', response.data.hospitalId)

        // 🔄 Reload and Navigate to the respective role page
        if (role === 'Hospital') {
          window.location.replace('/app/dashboard')
        } else if (role === 'Receptionist') {
          window.location.replace('/app/receptionist')
        } else {
          window.location.replace('/app/coordinator')
        }
      }
    } catch (error) {
      const errMsg = error.response?.data?.message || 'Login failed'
      toast.error(errMsg)
    }
  }


  const handleForgotPassword = async () => {
    if (!forgotEmail) {
      toast.error('Please enter your email.')
      return
    }
    try {
      const res = await axios.post(`${SERVER}/v1/hospital/auth/forgot-password`, {
        email: forgotEmail,
      })
      toast.success(res.data?.message || 'Password reset link sent.')
      setShowModal(false)
      setForgotEmail('')
    } catch (err) {
      const errMsg = err.response?.data?.message || 'Request failed.'
      toast.error(errMsg)
    }
  }

  useEffect(() => {
    localStorage.setItem("theme", 'light')
  }, [])
  return (
    <>
      {/* Forgot Password Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white dark:bg-gray-800 p-6 rounded shadow-md w-96">
            <h2 className="text-lg font-bold mb-4 text-gray-800 dark:text-gray-200">Forgot Password</h2>
            <Label>
              <span>Email</span>
              <Input
                className="mt-1"
                type="email"
                value={forgotEmail}
                onChange={(e) => setForgotEmail(e.target.value)}
                placeholder="Enter your email"
              />
            </Label>
            <div className="flex justify-end mt-4">
              <Button className="mr-2" layout="outline" onClick={() => setShowModal(false)}>Cancel</Button>
              <Button onClick={handleForgotPassword}>Submit</Button>
            </div>
          </div>
        </div>
      )}

      {/* Login UI */}
      <div className="flex min-h-screen">
        <form autoComplete="on" className="w-full lg:w-3/5 flex flex-col justify-center px-8 bg-primary" onSubmit={(e) => {
          e.preventDefault();
          handleLogin();
        }}>
          <div className="max-w-md mx-auto">
            <h1 className="text-3xl font-bold text-white mb-6">Login to Your account</h1>

            <Label className="text-black">
              <span className='text-white font-bold'>Select Role</span>
              <Select className="mt-1" style={{ background: "white" }} value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="Hospital" style={{ color: 'black' }}>Hospital</option>
                <option value="Receptionist">Receptionist</option>
                <option value="Coordinator">Coordinator</option>
              </Select>
            </Label>

            <Label className="mt-4 text-white">
              <span className='text-white font-bold'>Username or Email</span>
              <Input
                className="mt-1 "
                style={{ background: "white" }}
                type="text"
                placeholder="Email or Phone Number"
                value={email}
                name="email"               // ✅ Changed to "email" for better detection
                autoComplete="email"       // ✅ Changed to "email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </Label>

            <Label className="mt-4 text-white relative">
              <span className='text-white font-bold'>Password</span>
              <Input
                className="mt-1 pr-10"
                style={{ background: "white" }}
                type={showPassword ? "text" : "password"}
                placeholder="***************"
                value={password}
                name="password"                  // ✅ Changed to "password"
                autoComplete="current-password"  // ✅ Autofill hint
                onChange={(e) => setPassword(e.target.value)}
              />
              <div
                style={{ top: 35, right: 10 }}
                className="absolute text-gray-400 cursor-pointer"
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
              </div>
            </Label>

            <div className="flex items-center justify-between mt-4 text-white text-sm">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  className="form-checkbox text-pink-500"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span className="ml-2">Remember me</span>
              </label>
              <button
                type="button"
                className="text-blue-400 hover:underline"
                onClick={() => setShowModal(true)}
              >
                Forgot Password?
              </button>
            </div>

            <Button
              type="submit"                      // ✅ Changed to "submit" to trigger form submission
              className="mt-6 bg-pink-500 hover:bg-pink-600 w-full"
            >
              Login
            </Button>
          </div>
        </form>


        {/* Right Image */}
        <div className="hidden lg:w-3/5 lg:flex justify-end items-center bg-red-300">
          <img src={LoginImage} alt="Login Illustration" className="w-full h-screen" />
        </div>
      </div>
    </>
  )
}

export default Login
