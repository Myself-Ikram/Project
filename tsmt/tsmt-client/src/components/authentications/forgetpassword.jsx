import React, { useState } from "react";
import { FiMail, FiLock, FiSend } from "react-icons/fi";
import forgotPasswordImage from '../../assets/images/forgot.png';
import { Link, useNavigate } from "react-router-dom";
import { axiosRequest } from "../../utlis/axiosConfig";

const ForgotPasswordPage = () => {
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState(new Array(6).fill("")); // Changed to 6 digits
    const [showOtpInput, setShowOtpInput] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSendOtp = async (e) => {
        e.preventDefault();
        if (!email) {
            setError("Please enter a valid email address.");
            return;
        }
        setLoading(true);
        setError('');
        try {
            await axiosRequest({
                url: "/client/auth/forgot/password",
                method: "POST",
                data: { email },
            });
            alert("An OTP has been sent to your email address.");
            setShowOtpInput(true);
        } catch (err) {
            setError(err.response?.data?.message || "Failed to send OTP. Please check the email and try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const finalOtp = otp.join("");
        if (finalOtp.length < 6) { // Changed to 6 digits
            setError("Please enter the complete 6-digit OTP.");
            return;
        }
        setLoading(true);
        setError('');
        try {
            await axiosRequest({
                url: "/client/auth/forgot/password",
                method: "POST",
                data: { email, otp: finalOtp },
            });
            alert("OTP verified successfully! You can now reset your password.");
            navigate('/reset-password', { state: { email } });
        } catch (err) {
            setError(err.response?.data?.message || "Invalid OTP. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleOtpChange = (element, index) => {
        if (isNaN(element.value)) return;
        setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);
        if (element.nextSibling && element.value) {
            element.nextSibling.focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && !otp[index] && e.target.previousSibling) {
            e.target.previousSibling.focus();
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 relative p-4">
            <div className="absolute top-4 left-4 text-black text-sm">
                <div className="font-semibold">T. Sriram, Mehta & Tadimalla</div>
                <div>Chartered Accountants</div>
            </div>
            <div className="bg-white shadow-lg rounded-lg flex overflow-hidden w-[900px] max-w-full md:w-[900px] flex-col md:flex-row">
                <div className="hidden md:flex w-full md:w-[45%] bg-blue-600 items-center justify-center">
                    <img src={forgotPasswordImage} alt="Forgot Password Illustration" className="w-full" />
                </div>
                <div className="w-full md:w-[55%] p-6 flex flex-col justify-center">
                    <div className="flex justify-center mb-3 text-blue-600 text-3xl"><FiLock /></div>
                    <div className="text-center mb-5">
                        <h2 className="text-xl font-semibold text-black">Forgot Password</h2>
                        <p className="text-xs text-gray-500 mt-1">Enter your email to receive a verification code.</p>
                    </div>
                    <form className="space-y-4 text-sm" onSubmit={handleSubmit}>
                        <div>
                            <label className="block mb-1 font-medium text-black">Email ID:</label>
                            <div className="relative flex items-center justify-center">
                                <span className="absolute left-3 top-3 text-gray-400 text-sm"><FiMail /></span>
                                <input
                                    type="email"
                                    placeholder="Enter your email id"
                                    className="pl-9 pr-3 py-2 w-full border border-gray-300 rounded-md text-sm focus:outline-none focus:border-blue-500"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={showOtpInput || loading}
                                    required
                                />
                                <button
                                    type="button"
                                    onClick={handleSendOtp}
                                    className="ml-2 bg-blue-600 text-white py-2 px-4 rounded-md text-sm hover:bg-blue-700 transition flex items-center gap-1 disabled:bg-gray-400"
                                    disabled={loading || showOtpInput}
                                >
                                    <FiSend className="text-base" />
                                    {loading && !showOtpInput ? 'Sending...' : 'Send'}
                                </button>
                            </div>
                        </div>

                        {showOtpInput && (
                            <div className="space-y-4 pt-4">
                                <p className="text-center text-xs text-gray-500">Enter the 6-digit code sent to your email address.</p> {/* Changed to 6-digit */}
                                <div className="flex justify-center space-x-2">
                                    {otp.map((data, index) => ( // Changed to 6 inputs
                                        <input
                                            key={index}
                                            type="text"
                                            maxLength="1"
                                            className="w-10 h-12 text-center text-xl border border-gray-300 rounded-md focus:outline-none focus:border-blue-500"
                                            value={data}
                                            onChange={(e) => handleOtpChange(e.target, index)}
                                            onKeyDown={(e) => handleKeyDown(e, index)}
                                            onFocus={(e) => e.target.select()}
                                            disabled={loading}
                                        />
                                    ))}
                                </div>
                                <button
                                    type="submit"
                                    className="w-full mt-2 bg-blue-600 text-white py-2 rounded-md text-sm hover:bg-blue-700 transition flex justify-center items-center gap-2 disabled:bg-gray-400"
                                    disabled={loading}
                                >
                                    <FiSend className="text-base" />
                                    {loading ? 'Verifying...' : 'Submit & Proceed'}
                                </button>
                            </div>
                        )}

                        {error && <p className="text-center text-sm text-red-500 font-semibold">{error}</p>}

                        <p className="text-center text-xs text-gray-500 pt-3">
                            Remember your password?{" "}
                            <Link to="/" className="text-blue-500 hover:underline">Login</Link>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ForgotPasswordPage;
