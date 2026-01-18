import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import { hosturl } from '../constants/constant';

export default function ForgotPassword() {
    const navigate = useNavigate();
    const [mobileNumber, setMobileNumber] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [currentPassword, setCurrentPassword] = useState('');
    const [step, setStep] = useState(1); // 1: Mobile, 2: OTP, 3: New Password
    const [loading, setLoading] = useState(false);

    const handleSendOtp = async () => {
        setLoading(true);
        try {
            const response = await axios.post(`${hosturl}/vendor/auth/forgot-password`, { mobileNumber });
            toast.success(response.data.message);
            setStep(2); // Move to OTP step
        } catch (err) {
            const msg = err.response?.data?.message || 'Failed to send OTP. Please try again.';
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async () => {
        setLoading(true);
        try {
            const response = await axios.post(`${hosturl}/vendor/auth/verify-otp`, { mobileNumber, otp });
            toast.success(response.data.message);
            setStep(3); // Move to New Password step
        } catch (err) {
            const msg = err.response?.data?.message || 'Invalid OTP. Please try again.';
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async () => {
        setLoading(true);
        try {
            const response = await axios.post(`${hosturl}/vendor/auth/reset-password`, {
                mobileNumber,
                currentPassword,
                newPassword,
            });
            toast.success(response.data.message);
            setTimeout(() => {
                navigate('/'); // Redirect to login or home
            }, 1500);
        } catch (err) {
            const msg = err.response?.data?.message || 'Failed to reset password. Please try again.';
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-200 to-green-100 p-4">
            <Toaster position="top-right" reverseOrder={false} />

            <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-8">
                <h2 className="text-3xl font-bold mb-6 text-center">Forgot Password</h2>

                {step === 1 && (
                    <div>
                        <label className="label"><span className="label-text">Mobile Number</span></label>
                        <input
                            type="tel"
                            className="input input-bordered w-full"
                            value={mobileNumber}
                            onChange={(e) => setMobileNumber(e.target.value)}
                            placeholder="Enter your mobile number"
                        />
                        <button
                            className="btn btn-success w-full mt-4"
                            onClick={handleSendOtp}
                            disabled={loading}
                        >
                            {loading ? 'Sending OTP...' : 'Send OTP'}
                        </button>
                    </div>
                )}

                {step === 2 && (
                    <div>
                        <label className="label"><span className="label-text">Enter OTP</span></label>
                        <input
                            type="text"
                            className="input input-bordered w-full"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            placeholder="Enter the OTP sent to your mobile"
                        />
                        <button
                            className="btn btn-success w-full mt-4"
                            onClick={handleVerifyOtp}
                            disabled={loading}
                        >
                            {loading ? 'Verifying...' : 'Verify OTP'}
                        </button>
                    </div>
                )}

                {step === 3 && (
                    <div>
                        <label className="label"><span className="label-text">Current Password</span></label>
                        <input
                            type="password"
                            className="input input-bordered w-full"
                            value={currentPassword}
                            onChange={(e) => setCurrentPassword(e.target.value)}
                            placeholder="Enter your current password"
                        />
                        <label className="label"><span className="label-text">New Password</span></label>
                        <input
                            type="password"
                            className="input input-bordered w-full"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="Enter your new password"
                        />
                        <button
                            className="btn btn-success w-full mt-4"
                            onClick={handleResetPassword}
                            disabled={loading}
                        >
                            {loading ? 'Resetting...' : 'Reset Password'}
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

