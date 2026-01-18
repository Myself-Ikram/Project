// src/pages/MyStore.js
import React, { useState, useEffect } from 'react';
import { hosturl } from '../components/constants/constant';
import toast, { Toaster } from 'react-hot-toast';
import { axiosRequest } from '../utlis/axiosconfig';

const MyStore = () => {
    const vendorId = localStorage.getItem('vendorId');

    const [storeDetails, setStoreDetails] = useState({
        username: '',
        phoneNumber: '',
        email: '',
        gstNumber: '',
        accountNumber: '',
        ifscCode: '',
        bankName: '',
        latitude: '',
        longitude: '',
        panCardImage: '', 
        password: '',
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStoreDetails = async () => {
            try {
                const response = await axiosRequest({url:`/vendor/auth/${vendorId}`}); 
                               
                setStoreDetails({
                    username: response.username,
                    phoneNumber: response.phoneNumber,
                    email: response.email,
                    gstNumber: response.gstNumber,
                    accountNumber: response.bankDetails.accountNumber,
                    ifscCode: response.bankDetails.ifscCode,
                    bankName: response.bankDetails.bankName,
                    latitude: response.latitude,
                    longitude: response.longitude,
                    panCardImage: response.panCardImage, 
                });
            } catch (error) {
                toast.error('Failed to fetch store details.');
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchStoreDetails();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setStoreDetails((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        const formData = new FormData();
        Object.entries(storeDetails).forEach(([key, value]) => {
            formData.append(key, value);
        });
        const payload = {
            bankDetails: {
            accountNumber: storeDetails.accountNumber,
            ifscCode: storeDetails.ifscCode,
            bankName: storeDetails.bankName
    },
            
            username: storeDetails.username,
            email: storeDetails.email,
            password: storeDetails.password,
            phoneNumber: storeDetails.phoneNumber,
            gstNumber: storeDetails.gstNumber,
            panCardImage: storeDetails.panCardImage,
            latitude: storeDetails.latitude,
            longitude: storeDetails.longitude
        }
        try {
            const response = await axiosRequest({url:`/vendor/auth/${vendorId}`,method:"PATCH",data:payload});
            toast.success('Store details updated successfully!');
        } catch (error) {
            toast.error('Failed to update store details.');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div>Loading...</div>;
    }
    // Default image URL to show when no PAN Card image is available
    const defaultPanCardImage = 'https://via.placeholder.com/300?text=No+PAN+Card+Image';

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br">
            <Toaster position="top-right" reverseOrder={false} />

            <div className="w-full max-w-3xl bg-white rounded-xl shadow-xl p-8">
                <h2 className="text-3xl font-bold mb-6 text-center">My Store Profile</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="label"><span className="label-text">Full Name / Username</span></label>
                        <input
                            name="username"
                            type="text"
                            className="input input-bordered w-full"
                            onChange={handleChange}
                            value={storeDetails.username}
                            required
                        />
                    </div>

                    <div>
                        <label className="label"><span className="label-text">Phone Number</span></label>
                        <input
                            name="phoneNumber"
                            type="tel"
                            className="input input-bordered w-full"
                            value={storeDetails.phoneNumber}
                            disabled
                        />
                    </div>

                    <div>
                        <label className="label"><span className="label-text">Email</span></label>
                        <input
                            name="email"
                            type="email"
                            className="input input-bordered w-full"
                            value={storeDetails.email}
                            disabled
                        />
                    </div>

                    <div>
                        <label className="label"><span className="label-text">GST Number</span></label>
                        <input
                            name="gstNumber"
                            type="text"
                            className="input input-bordered w-full"
                            onChange={handleChange}
                            value={storeDetails.gstNumber}
                            required
                        />
                    </div>

                    <div>
                        <label className="label"><span className="label-text">Bank Account Number</span></label>
                        <input
                            name="accountNumber"
                            type="text"
                            className="input input-bordered w-full"
                            onChange={handleChange}
                            value={storeDetails.accountNumber}
                            required
                        />
                    </div>

                    <div>
                        <label className="label"><span className="label-text">IFSC Code</span></label>
                        <input
                            name="ifscCode"
                            type="text"
                            className="input input-bordered w-full"
                            onChange={handleChange}
                            value={storeDetails.ifscCode}
                            required
                        />
                    </div>

                    <div>
                        <label className="label"><span className="label-text">Bank Name</span></label>
                        <input
                            name="bankName"
                            type="text"
                            className="input input-bordered w-full"
                            onChange={handleChange}
                            value={storeDetails.bankName}
                            required
                        />
                    </div>

                    {/* Latitude Field */}
                    <div>
                        <label className="label"><span className="label-text">Latitude</span></label>
                        <input
                            name="latitude"
                            type="text"
                            className="input input-bordered w-full"
                            value={storeDetails.latitude}
                            disabled
                        />
                    </div>

                    {/* Longitude Field */}
                    <div>
                        <label className="label"><span className="label-text">Longitude</span></label>
                        <input
                            name="longitude"
                            type="text"
                            className="input input-bordered w-full"
                            value={storeDetails.longitude}
                            disabled
                        />
                    </div>

                    {/* PAN Card Image Display */}
                    <div>
                        <label className="label"><span className="label-text">PAN Card Image</span></label>
                        <div className="mt-2">
                            <img 
                                src={storeDetails.panCardImage && storeDetails.panCardImage !== '' ? `${hosturl}${storeDetails.panCardImage}` : defaultPanCardImage} 
                                alt="PAN Card" 
                                className="h-32 w-32 rounded " 
                            />
                        </div>
                    </div>

                    

                    <div className="mt-6 flex justify-center">
                        <button className="btn btn-success w-1/2" type="submit" disabled={loading}>
                            {loading ? 'Updating...' : 'Update Profile'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default MyStore;
