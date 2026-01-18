// src/pages/Details.js
import React, { useState, useEffect } from 'react';
import { axiosRequest } from '../utlis/axiosconfig';
import toast, { Toaster } from 'react-hot-toast';

const Details = () => {
    const [storeDetails, setStoreDetails] = useState({
        email: '',
        phoneNumber: '',
        address: '',
        linkedin: '',
        instagram: '',
        twitter: '',
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                const data = await axiosRequest({ url: `/admin/contact/support` });
                const res = data?.[0]
                setStoreDetails({
                    email: res.email || '',
                    phoneNumber: res.phoneNumber || '',
                    address: res.address || '',
                    linkedin: res.linkedin || '',
                    instagram: res.instagram || '',
                    twitter: res.twitter || '',
                    id: res?._id || ''
                });
            } catch (error) {
                toast.error("Failed to fetch details.");
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchDetails();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setStoreDetails(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axiosRequest({
                url: `/admin/contact/support/${storeDetails?.id}`,
                method: "PATCH",
                data: storeDetails
            });
            toast.success("Details updated successfully!");
        } catch (error) {
            toast.error("Failed to update details.");
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br">
            <Toaster position="top-right" />
            <div className="w-full max-w-2xl bg-white p-8 shadow-xl rounded-xl">
                <h2 className="text-2xl font-bold text-center mb-6">Update Contact Details</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="label"><span className="label-text">Email</span></label>
                        <input
                            type="email"
                            name="email"
                            className="input input-bordered w-full"
                            value={storeDetails.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <label className="label"><span className="label-text">Phone Number (comma or space separated)</span></label>
                        <input
                            type="text"
                            name="phoneNumber"
                            className="input input-bordered w-full"
                            value={storeDetails.phoneNumber}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div>
                        <label className="label"><span className="label-text">Address</span></label>
                        <input
                            type="text"
                            name="address"
                            className="input input-bordered w-full"
                            value={storeDetails.address}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label className="label"><span className="label-text">LinkedIn</span></label>
                        <input
                            type="url"
                            name="linkedin"
                            className="input input-bordered w-full"
                            value={storeDetails.linkedin}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label className="label"><span className="label-text">Instagram</span></label>
                        <input
                            type="url"
                            name="instagram"
                            className="input input-bordered w-full"
                            value={storeDetails.instagram}
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label className="label"><span className="label-text">Twitter</span></label>
                        <input
                            type="url"
                            name="twitter"
                            className="input input-bordered w-full"
                            value={storeDetails.twitter}
                            onChange={handleChange}
                        />
                    </div>

                    <div className="flex justify-center mt-6">
                        <button className="btn btn-primary w-1/2" type="submit" disabled={loading}>
                            {loading ? 'Updating...' : 'Update'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Details;


