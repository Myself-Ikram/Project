import React, { useState } from "react";
import { FiUser, FiMail, FiLock, FiPhone, FiBriefcase, FiChevronDown } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import registerImage from '../../assets/images/register.png';
import { hosturl } from "../constants/constant";

const RegisterPage = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        number: "",
        company: "",
        companyType: "",
        email: "",
        password: "",
        terms: false,
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === "checkbox" ? checked : value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formData.terms) {
            alert("Please accept Terms & Conditions.");
            return;
        }

        try {
            const response = await axios.post(`${hosturl}/client/auth/send/otp`, {
                email: formData.email,
            });

            if (response.data) {
                navigate("/otp", { state: formData });
            } else {
                alert("Failed to send OTP: " + (response.data.message || "Unknown error"));
            }
        } catch (error) {
            console.error("Signup Error:", error);
            alert("Error sending OTP. Please try again.");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-100 relative p-4">
            <div className="absolute top-4 left-4 text-black dark:text-black text-sm">
                <div className="font-semibold">T. Sriram, Mehta & Tadimalla</div>
                <div>Chartered Accountants</div>
            </div>

            <div className="bg-white shadow-lg rounded-lg flex overflow-hidden w-full max-w-4xl flex-col md:flex-row">
                <div className="hidden md:flex w-full md:w-[45%] bg-blue-600 items-center justify-center">
                    <img src={registerImage} alt="Register Illustration" className="w-full" />
                </div>

                <div className="w-full md:w-[55%] p-6 flex flex-col justify-center">
                    <div className="flex justify-center mb-3 text-blue-600 text-3xl">
                        <FiUser />
                    </div>
                    <div className="text-center mb-5">
                        <h2 className="text-xl font-semibold text-gray-800">Create your Account</h2>
                        <p className="text-xs text-gray-500 mt-1">Please enter your credentials below.</p>
                    </div>

                    <form className="space-y-3 text-sm" onSubmit={handleSubmit}>
                        <div className="flex flex-col md:flex-row md:space-x-4 space-y-3 md:space-y-0">
                            <div className="w-full md:w-1/2">
                                <label className="block mb-1 font-medium text-gray-800">Name:</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2.5 text-gray-400 text-sm">
                                        <FiUser />
                                    </span>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Enter your name"
                                        className="pl-9 pr-3 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-gray-800 bg-white"
                                    />
                                </div>
                            </div>
                            <div className="w-full md:w-1/2">
                                <label className="block mb-1 font-medium text-gray-800">Mobile Number:</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2.5 text-gray-400 text-sm">
                                        <FiPhone />
                                    </span>
                                    <input
                                        type="tel"
                                        name="number"
                                        value={formData.number}
                                        onChange={handleChange}
                                        placeholder="Enter your mobile number"
                                        className="pl-9 pr-3 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-gray-800 bg-white"
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block mb-1 font-medium text-gray-800">Company Name:</label>
                            <div className="relative">
                                <span className="absolute left-3 top-2.5 text-gray-400 text-sm">
                                    <FiBriefcase />
                                </span>
                                <input
                                    type="text"
                                    name="company"
                                    value={formData.company}
                                    onChange={handleChange}
                                    placeholder="Enter your Company Name"
                                    className="pl-9 pr-3 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-gray-800 bg-white"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block mb-1 font-medium text-gray-800">Company Type:</label>
                            <div className="relative">
                                <span className="absolute right-3 top-2.5 text-gray-400 text-sm">
                                    <FiChevronDown />
                                </span>
                                <select
                                    name="companyType"
                                    value={formData.companyType}
                                    onChange={handleChange}
                                    className="pl-3 pr-9 py-2 w-full border border-gray-300 rounded-md appearance-none focus:outline-none focus:border-blue-500 text-gray-800 bg-white"
                                >
                                    <option value="">Select Company Type</option>
                                    <option value="partnership">Partnership</option>
                                    <option value="sole-proprietorship">Sole proprietorship</option>
                                    <option value="llp">LLP</option>
                                    <option value="trust">Trust</option>
                                    <option value="aopi-boi">AOPI/BOI</option>
                                    <option value="private-limited">Private Limited</option>
                                    <option value="others">Others</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex flex-col md:flex-row md:space-x-4 space-y-3 md:space-y-0">
                            <div className="w-full md:w-1/2">
                                <label className="block mb-1 font-medium text-gray-800">Email ID:</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2.5 text-gray-400 text-sm">
                                        <FiMail />
                                    </span>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Enter your email id"
                                        className="pl-9 pr-3 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-gray-800 bg-white"
                                    />
                                </div>
                            </div>
                            <div className="w-full md:w-1/2">
                                <label className="block mb-1 font-medium text-gray-800">Password:</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2.5 text-gray-400 text-sm">
                                        <FiLock />
                                    </span>
                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        placeholder="Enter your password"
                                        className="pl-9 pr-3 py-2 w-full border border-gray-300 rounded-md focus:outline-none focus:border-blue-500 text-gray-800 bg-white"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center mt-2">
                            <input
                                type="checkbox"
                                id="terms"
                                name="terms"
                                checked={formData.terms}
                                onChange={handleChange}
                                className="form-checkbox h-4 w-4 text-blue-600"
                            />
                            <label htmlFor="terms" className="ml-2 text-xs text-gray-700">
                                Accept{" "}
                                <a href="#" className="text-blue-500 hover:underline">
                                    Terms & Conditions
                                </a>
                            </label>
                        </div>

                        <button
                            type="submit"
                            className="w-full mt-2 bg-blue-600 text-white py-2 rounded-md text-sm hover:bg-blue-700 transition flex justify-center items-center gap-2"
                        >
                            <FiUser className="text-base" />
                            Sign up
                        </button>

                        <p className="text-center text-xs text-gray-500 mt-3">
                            Already have an account?{" "}
                            <a href="/" className="text-blue-500 hover:underline">
                                Login
                            </a>
                        </p>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
