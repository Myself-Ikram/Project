import React, { useState, useEffect } from "react";
import { FiLock } from "react-icons/fi";
import resetPasswordImage from '../../assets/images/forgot.png';
import { Link, useLocation, useNavigate } from "react-router-dom";
import { axiosRequest } from "../../utlis/axiosConfig";

const ResetPasswordPage = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Retrieve email from the previous route's state
    const email = location.state?.email;

    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Redirect if email is not present
    useEffect(() => {
        if (!email) {
            navigate('/');
        }
    }, [email, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validation
        if (!password || !confirmPassword) {
            setError("Please fill in both password fields.");
            return;
        }
        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        if (password.length < 6) {
            setError("Password must be at least 6 characters long.");
            return;
        }

        setLoading(true);
        try {
            await axiosRequest({
                url: "/client/auth/reset/password",
                method: "POST",
                data: {
                    email: email,
                    newPassword: password,
                },
            });
            alert("Your password has been successfully reset! Please login with your new password.");
            navigate('/'); // Navigate to the login page
        } catch (err) {
            setError(err.response?.data?.message || "Failed to reset password. Please try again.");
        } finally {
            setLoading(false);
        }
    };
    if (!email) {
        return null
    }
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 relative p-4">
            <div className="absolute top-4 left-4 text-black text-sm">
                <div className="font-semibold">T. Sriram, Mehta & Tadimalla</div>
                <div>Chartered Accountants</div>
            </div>
            <div className="bg-white shadow-lg rounded-lg flex overflow-hidden w-[900px] max-w-full md:w-[900px] flex-col md:flex-row">
                <div className="hidden md:flex w-full md:w-[45%] bg-blue-600 items-center justify-center">
                    <img
                        src={resetPasswordImage}
                        alt="Reset Password Illustration"
                        className="w-full"
                    />
                </div>
                <div className="w-full md:w-[55%] p-6 flex flex-col justify-center">
                    <div className="flex justify-center mb-3 text-blue-600 text-3xl">
                        <FiLock />
                    </div>
                    <div className="text-center mb-5">
                        <h2 className="text-xl font-semibold">Reset Password</h2>
                        <p className="text-xs text-gray-500 mt-1">
                            Enter your new password below.
                        </p>
                    </div>
                    <form className="space-y-4 text-sm" onSubmit={handleSubmit}>
                        <div>
                            <label className="block mb-1 font-medium">New Password:</label>
                            <div className="relative">
                                <span className="absolute left-3 top-2.5 text-gray-400 text-sm"><FiLock /></span>
                                <input
                                    type="password"
                                    placeholder="Enter new password"
                                    className="pl-9 pr-3 py-2 w-full border border-gray-300 rounded-md text-sm focus:outline-none focus:border-blue-500"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block mb-1 font-medium">Confirm Password:</label>
                            <div className="relative">
                                <span className="absolute left-3 top-2.5 text-gray-400 text-sm"><FiLock /></span>
                                <input
                                    type="password"
                                    placeholder="Confirm new password"
                                    className="pl-9 pr-3 py-2 w-full border border-gray-300 rounded-md text-sm focus:outline-none focus:border-blue-500"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        {error && <p className="text-center text-sm text-red-500 font-semibold">{error}</p>}

                        <button
                            type="submit"
                            className="w-full mt-2 bg-blue-600 text-white py-2 rounded-md text-sm hover:bg-blue-700 transition flex justify-center items-center gap-2 disabled:bg-gray-400"
                            disabled={loading}
                        >
                            <FiLock className="text-base" />
                            {loading ? 'Resetting...' : 'Reset Password'}
                        </button>

                        <p className="text-center text-xs text-gray-500 mt-3">
                            Remembered your password?{" "}
                            <Link to="/" className="text-blue-500 hover:underline">
                                Login
                            </Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ResetPasswordPage;
