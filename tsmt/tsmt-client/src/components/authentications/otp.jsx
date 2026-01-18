import React, { useState } from "react";
import { FiCheckCircle, FiSend } from "react-icons/fi";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import otpVerificationImage from "../../assets/images/otp.svg";
import { COLORS, hosturl, } from "../constants/constant"; // Ensure hosturl is defined

const OTPVerificationPage = () => {
    const [otp, setOtp] = useState(Array(6).fill("")); // 6-digit OTP
    const [loading, setLoading] = useState(false);

    const inputRefs = Array.from({ length: 6 }, () => React.createRef());

    const location = useLocation();
    const navigate = useNavigate();

    const formData = location.state; // Contains all user data from the Register page

    const handleOtpChange = (e, index) => {
        const value = e.target.value;
        if (/^[0-9]?$/.test(value)) {
            const newOtp = [...otp];
            newOtp[index] = value;
            setOtp(newOtp);

            if (value && index < 5) inputRefs[index + 1].current.focus();
        }
    };

    const handleKeyDown = (e, index) => {
        if (e.key === "Backspace" && otp[index] === "" && index > 0) {
            inputRefs[index - 1].current.focus();
        }
    };

    const handleResendOtp = async () => {
        try {
            await axios.post(`${hosturl}/client/auth/send/otp`, { email: formData.email });
            alert("OTP resent to your email.");
        } catch (error) {
            alert("Failed to resend OTP.");
        }
    };

    const handleVerifyOtp = async (e) => {
        e.preventDefault();

        const fullOtp = otp.join("");
        if (fullOtp.length !== 6) {
            alert("Please enter a 6-digit OTP.");
            return;
        }

        setLoading(true);
        try {
            // 1. Verify OTP
            const verifyRes = await axios.post(`${hosturl}/client/auth/verify/otp`, {
                email: formData.email,
                otp: fullOtp,
            });
            if (verifyRes.status === 200) {
                // 2. Register user if OTP is valid
                const registerRes = await axios.post(`${hosturl}/client/auth/register`, {
                    ...formData,
                    companyName: formData?.company,
                });

                if (registerRes.status === 201) {
                    alert("Registration successful!");
                    navigate("/"); // ✅ Navigate to home
                } else {
                    alert("Registration failed.");
                }
            } else {
                alert("Invalid OTP.");
            }
        } catch (error) {
            alert(error?.response?.data?.message || 'Please try again!');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 relative p-4">
            {/* Company Header */}
            <div className="absolute top-4 left-4 text-black text-sm">
                <div className="font-semibold">T. Sriram, Mehta & Tadimalla</div>
                <div>Chartered Accountants</div>
            </div>

            {/* Card */}
            <div className="bg-white shadow-lg rounded-lg flex overflow-hidden w-[900px] max-w-full md:w-[900px] flex-col">
                {/* Image */}
                <div className="hidden md:flex w-full h-64 items-center justify-center p-4">
                    <img src={otpVerificationImage} alt="OTP" className="h-full object-contain" />
                </div>

                {/* OTP Form */}
                <div className="w-full p-6 flex flex-col justify-center items-center text-white" style={{ backgroundColor: COLORS.primary }}>
                    <div className="flex justify-center mb-3 text-white text-3xl">
                        <FiCheckCircle />
                    </div>
                    <div className="text-center mb-5">
                        <h2 className="text-xl font-semibold">OTP Verification</h2>
                        <p className="text-xs mt-1">
                            Enter the 6-digit code sent to your email address to continue.
                        </p>
                    </div>

                    <form onSubmit={handleVerifyOtp} className="space-y-4 w-full max-w-sm">
                        <div className="flex justify-center space-x-2">
                            {otp.map((digit, index) => (
                                <input
                                    key={index}
                                    type="text"
                                    maxLength="1"
                                    value={digit}
                                    onChange={(e) => handleOtpChange(e, index)}
                                    onKeyDown={(e) => handleKeyDown(e, index)}
                                    ref={inputRefs[index]}
                                    className="w-12 h-12 text-center text-2xl font-bold border border-gray-300 rounded-md text-black focus:outline-none focus:border-blue-500"
                                    style={{ backgroundColor: "white" }}
                                />
                            ))}
                        </div>

                        <div className="text-center text-xs mt-3">
                            Didn't get the code?{" "}
                            <button
                                type="button"
                                onClick={handleResendOtp}
                                className="text-white font-semibold hover:underline flex items-center justify-center mx-auto gap-1"
                            >
                                <FiSend className="text-sm" />
                                Resend
                            </button>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full mt-4 bg-white text-blue-600 py-3 rounded-md text-base font-semibold hover:bg-gray-100 transition flex justify-center items-center gap-2"
                        >
                            <FiCheckCircle className="text-lg" />
                            {loading ? "Verifying..." : "Verify"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default OTPVerificationPage;
