import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { hosturl } from '../constants/constant';
import toast, { Toaster } from 'react-hot-toast';

export default function Register() {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        username: '',
        phoneNumber: '',
        email: '',
        gstNumber: '',
        password: '',
        accountNumber: '',
        ifscCode: '',
        bankName: '',
        panCardImage: null,
    });

    const [location, setLocation] = useState({ latitude: '', longitude: '' }); // Changed to empty strings for manual input
    const [locationLoading, setLocationLoading] = useState(false);
    const [registrationLoading, setRegistrationLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        setForm((prev) => {
            let newValue = value;

            if (name === 'phoneNumber') {
                newValue = newValue.replace(/[^0-9]/g, '').slice(0, 10);
            } else if (name === 'email' || name === 'gstNumber' || name === 'accountNumber' || name === 'ifscCode') {
                newValue = newValue.toUpperCase();
            }

            return {
                ...prev,
                [name]: files ? files[0] : newValue,
            };
        });
    };

    const handleLocationChange = (e) => {
        const { name, value } = e.target;
        // Allow numbers and a single decimal point
        const sanitizedValue = value.replace(/[^0-9.]/g, '').replace(/(\..*)\./g, '$1');
        setLocation((prev) => ({
            ...prev,
            [name]: sanitizedValue,
        }));
    };

    const getLocation = () => {
        if (!navigator.geolocation) {
            toast.error('Geolocation is not supported by your browser.');
            return;
        }

        setLocationLoading(true);
        toast.loading('Fetching your current location...', { id: 'locationToast' });

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                // Convert to string to match input field's value type
                setLocation({ latitude: latitude.toString(), longitude: longitude.toString() });
                setLocationLoading(false);
                toast.success('Location obtained successfully!', { id: 'locationToast' });
            },
            (error) => {
                setLocationLoading(false);
                let errorMessage = 'Failed to get location.';
                switch (error.code) {
                    case error.PERMISSION_DENIED:
                        errorMessage = 'Location access denied. Please allow location access or enter manually.';
                        break;
                    case error.POSITION_UNAVAILABLE:
                        errorMessage = 'Location information is unavailable.';
                        break;
                    case error.TIMEOUT:
                        errorMessage = 'Timed out while getting location.';
                        break;
                    case error.UNKNOWN_ERROR:
                        errorMessage = 'An unknown error occurred.';
                        break;
                }
                toast.error(errorMessage, { id: 'locationToast' });
                console.error("Geolocation error:", error);
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0,
            }
        );
    };

    const validateForm = () => {
        // Basic required field validation
        if (!form.username || !form.phoneNumber || !form.email || !form.password ||
            !form.gstNumber || !form.panCardImage || !form.accountNumber ||
            !form.ifscCode || !form.bankName) {
            toast.error('Please fill in all required fields.');
            return false;
        }

        // Location check
        if (!location.latitude || !location.longitude) {
            toast.error('Latitude and Longitude are mandatory.');
            return false;
        }

        // Validate Latitude and Longitude formats (optional, but good practice)
        const latLongRegex = /^-?\d+(\.\d+)?$/;
        if (!latLongRegex.test(location.latitude) || !latLongRegex.test(location.longitude)) {
            toast.error('Please enter valid numeric values for Latitude and Longitude.');
            return false;
        }
        const latNum = parseFloat(location.latitude);
        const longNum = parseFloat(location.longitude);
        if (latNum < -90 || latNum > 90 || longNum < -180 || longNum > 180) {
            toast.error('Latitude must be between -90 and 90. Longitude must be between -180 and 180.');
            return false;
        }

        // Specific format validations
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(form.email)) {
            toast.error('Please enter a valid email address.');
            return false;
        }

        if (form.phoneNumber.length !== 10) {
            toast.error('Phone number must be exactly 10 digits.');
            return false;
        }

        return true;
    };

    const handleRegister = async () => {
        if (!validateForm()) {
            return;
        }

        setRegistrationLoading(true);

        const formData = new FormData();
        formData.append('username', form.username);
        formData.append('email', form.email);
        formData.append('phoneNumber', form.phoneNumber);
        formData.append('password', form.password);
        formData.append('gstNumber', form.gstNumber);
        formData.append('panCardImage', form.panCardImage);
        formData.append('latitude', location.latitude);
        formData.append('longitude', location.longitude);

        formData.append(
            'bankDetails',
            JSON.stringify({
                accountNumber: form.accountNumber,
                ifscCode: form.ifscCode,
                bankName: form.bankName,
            })
        );

        try {
            const response = await axios.post(`${hosturl}/vendor/auth/register`, formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            const { message, token, vendor } = response.data;

            // localStorage.setItem('vendorId', vendor.id);
            // localStorage.setItem('vendorName', vendor.username);
            // localStorage.setItem('vendorEmail', vendor.email);
            // localStorage.setItem('vendorToken', token);

            toast.success(message || 'Registration successful! Redirecting to dashboard...');
            setTimeout(() => {
                navigate('/');
            }, 1500);
        } catch (err) {
            const msg = err.response?.data?.message || 'Registration failed. Please check your details and try again.';
            toast.error(msg);
        } finally {
            setRegistrationLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-green-200 to-green-100 p-4">
            <Toaster position="top-right" reverseOrder={false} />

            <div className="w-full max-w-3xl bg-white rounded-xl shadow-xl p-8">
                <h2 className="text-3xl font-bold mb-6 text-center">Register Your Store</h2>

                <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <label className="label"><span className="label-text">Full Name / Username</span></label>
                        <input
                            name="username"
                            className="input input-bordered w-full"
                            onChange={handleChange}
                            value={form.username}
                        />
                    </div>

                    <div>
                        <label className="label"><span className="label-text">Phone Number</span></label>
                        <input
                            name="phoneNumber"
                            type="tel"
                            inputMode="numeric"
                            maxLength={10}
                            className="input input-bordered w-full"
                            onChange={handleChange}
                            value={form.phoneNumber}
                        />
                    </div>

                    <div>
                        <label className="label"><span className="label-text">Email</span></label>
                        <input
                            name="email"
                            type="email"
                            className="input input-bordered w-full"
                            onChange={handleChange}
                            value={form.email}
                        />
                    </div>

                    <div>
                        <label className="label"><span className="label-text">GST Number</span></label>
                        <input
                            name="gstNumber"
                            type="text"
                            className="input input-bordered w-full"
                            onChange={handleChange}
                            value={form.gstNumber}
                        />
                    </div>

                    <div>
                        <label className="label"><span className="label-text">PAN Card Upload</span></label>
                        <input
                            name="panCardImage"
                            type="file"
                            className="file-input file-input-bordered w-full"
                            onChange={handleChange}
                            accept="image/*"
                        />
                        {form.panCardImage && (
                            <p className="text-sm text-gray-500 mt-1">Selected file: {form.panCardImage.name}</p>
                        )}
                    </div>

                    <div>
                        <label className="label"><span className="label-text">Password</span></label>
                        <input
                            name="password"
                            type="password"
                            className="input input-bordered w-full"
                            onChange={handleChange}
                            value={form.password}
                        />
                    </div>

                    {/* Geolocation Section */}
                    <div className="md:col-span-2">
                        <label className="label"><span className="label-text font-bold">Store Location (Latitude & Longitude)</span></label>
                        <div className="flex flex-col md:flex-row gap-4 mb-4">
                            <div className="flex-1">
                                <label className="label"><span className="label-text">Latitude</span></label>
                                <input
                                    name="latitude"
                                    type="text" // Keep as text to allow decimal point
                                    inputMode="decimal" // Suggest decimal keyboard
                                    className="input input-bordered w-full"
                                    onChange={handleLocationChange}
                                    value={location.latitude}
                                    placeholder="e.g., 17.4065"
                                />
                            </div>
                            <div className="flex-1">
                                <label className="label"><span className="label-text">Longitude</span></label>
                                <input
                                    name="longitude"
                                    type="text" // Keep as text to allow decimal point
                                    inputMode="decimal" // Suggest decimal keyboard
                                    className="input input-bordered w-full"
                                    onChange={handleLocationChange}
                                    value={location.longitude}
                                    placeholder="e.g., 78.4772"
                                />
                            </div>
                        </div>
                        <div className="flex justify-center">
                            <button
                                type="button"
                                onClick={getLocation}
                                disabled={locationLoading || registrationLoading}
                                className="btn btn-info w-full max-w-xs"
                            >
                                {locationLoading ? 'Fetching Location...' : 'Set From Current Location'}
                            </button>
                        </div>
                        {(!location.latitude || !location.longitude) && !locationLoading && (
                            <p className="text-red-500 text-sm mt-3 text-center">Latitude and Longitude are mandatory for registration.</p>
                        )}
                    </div>


                    <div>
                        <label className="label"><span className="label-text">Bank Account Number</span></label>
                        <input
                            name="accountNumber"
                            type="text"
                            inputMode="numeric"
                            className="input input-bordered w-full"
                            onChange={handleChange}
                            value={form.accountNumber}
                        />
                    </div>

                    <div>
                        <label className="label"><span className="label-text">IFSC Code</span></label>
                        <input
                            name="ifscCode"
                            type="text"
                            className="input input-bordered w-full"
                            onChange={handleChange}
                            value={form.ifscCode}
                        />
                    </div>

                    <div>
                        <label className="label"><span className="label-text">Bank Name</span></label>
                        <input
                            name="bankName"
                            type="text"
                            className="input input-bordered w-full"
                            onChange={handleChange}
                            value={form.bankName}
                        />
                    </div>
                </div>

                <div className="mt-6 flex justify-center">
                    <button className="btn btn-success w-1/2" onClick={handleRegister} disabled={registrationLoading || locationLoading}>
                        {registrationLoading ? 'Registering...' : 'Register'}
                    </button>
                </div>
            </div>
        </div>
    );
}