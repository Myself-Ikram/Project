import React, { useState, useEffect } from "react";
import axios from "axios";
import { FiSave, FiEdit, FiTrash2, FiPlus } from "react-icons/fi";
import { IoCloseOutline } from "react-icons/io5";
import { axiosRequest } from "../../utlis/axiosConfig";

const ProfilePage = () => {
    const [profile, setProfile] = useState(null);
    const [locations, setLocations] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentLocation, setCurrentLocation] = useState(null);

    // Fetch profile on mount
    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const data = await axiosRequest({ url: "/client/auth/specific" });
            setProfile(data);
            setLocations(data.locations || []);
        } catch (error) {
            console.error("Error fetching profile:", error);
        }
    };

    const handleSavePrimaryDetails = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const payload = {
            name: formData.get("name"),
            number: formData.get("number"),
            email: formData.get("email"),
            companyName: formData.get("companyName")
        };

        try {
            await axiosRequest({ url: "/client/auth/update", data: payload, method: "PATCH" });
            fetchProfile();
            alert("Primary details updated.");
        } catch (error) {
            console.error("Error updating primary details:", error);
        }
    };

    const handleSaveMainAddress = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const payload = {
            mainAddress: {
                name: formData.get("name"),
                address: formData.get("address"),
                state: formData.get("state"),
                city: formData.get("city"),
            }
        };

        try {
            await axiosRequest({ url: "/client/auth/update", data: payload, method: "PATCH" });
            fetchProfile();
            alert("Main address updated.");
        } catch (error) {
            console.error("Error updating main address:", error);
        }
    };

    const handleOpenModal = (location = null) => {
        setCurrentLocation(location);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setCurrentLocation(null);
    };

    const handleSaveLocation = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const newLoc = {
            name: formData.get("locationName"),
            address: formData.get("locationAddress"),
            state: formData.get("locationState"),
            city: formData.get("locationCity"),
        };

        try {
            if (currentLocation) {
                // Update
                const index = locations.findIndex(loc => loc._id === currentLocation._id);
                await axiosRequest({ url: `/client/auth/update/location/${index}`, method: 'PATCH', data: { ...newLoc } });
            } else {
                // Add
                await axiosRequest({ url: `/client/auth/add/location`, method: 'POST', data: { ...newLoc } });
            }

            handleCloseModal();
            fetchProfile();
        } catch (error) {
            console.error("Error saving location:", error);
        }
    };

    const handleDeleteLocation = async (locId) => {
        const index = locations.findIndex(loc => loc._id === locId);
        console.log(locId, 'ho');

        if (window.confirm("Are you sure you want to delete this location?")) {
            try {
                await axiosRequest({ url: `/client/auth/delete/location/${index}`, method: "DELETE" });
                fetchProfile();
            } catch (error) {
                console.error("Error deleting location:", error);
            }
        }
    };

    if (!profile) return <div className="text-center mt-10">Loading...</div>;

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <h1 className="text-3xl font-semibold mb-6">Profile</h1>

            {/* Primary Details Form */}
            <form onSubmit={handleSavePrimaryDetails} className="bg-white p-6 rounded-lg shadow-md mb-6 space-y-4">
                <h2 className="text-xl font-semibold">Primary Details</h2>
                <input name="name" defaultValue={profile.name} className="input input-bordered w-full" placeholder="Name" />
                <input name="number" defaultValue={profile.number} className="input input-bordered w-full" placeholder="Mobile" />
                <input name="email" defaultValue={profile.email} className="input input-bordered w-full" placeholder="Email" />
                <input name="companyName" defaultValue={profile.companyName} className="input input-bordered w-full" placeholder="Company Name" />
                <button className="btn btn-primary"><FiSave /> Save</button>
            </form>

            {/* Main Address Form */}
            <form onSubmit={handleSaveMainAddress} className="bg-white p-6 rounded-lg shadow-md mb-6 space-y-4">
                <h2 className="text-xl font-semibold">Main Address</h2>
                <input name="name" defaultValue={profile.mainAddress?.name} className="input input-bordered w-full" placeholder="Address Name" />
                <textarea name="address" defaultValue={profile.mainAddress?.address} className="textarea textarea-bordered w-full" placeholder="Address" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input name="state" defaultValue={profile.mainAddress?.state} className="input input-bordered w-full" placeholder="State" />
                    <input name="city" defaultValue={profile.mainAddress?.city} className="input input-bordered w-full" placeholder="City" />
                </div>
                <button className="btn btn-primary"><FiSave /> Save</button>
            </form>

            {/* Locations */}
            <div className="bg-white p-6 rounded-lg shadow-md mb-6">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">My Locations</h2>
                    <button className="btn btn-outline btn-sm" onClick={() => handleOpenModal()}><FiPlus /> Add Location</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {locations.map(loc => (
                        <div key={loc.id} className="border p-4 rounded shadow-sm">
                            <div className="flex justify-between">
                                <h3 className="font-semibold">{loc.name}</h3>
                                <div className="flex gap-2">
                                    <button onClick={() => handleOpenModal(loc)} className="text-blue-500 hover:underline"><FiEdit /></button>
                                    <button onClick={() => handleDeleteLocation(loc._id)} className="text-red-500 hover:underline"><FiTrash2 /></button>
                                </div>
                            </div>
                            <p>{loc.address}</p>
                            <p>{loc.city}, {loc.state}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Location Modal */}
            {isModalOpen && (
                <div className="fixed inset-0  bg-opacity-40 flex justify-center items-center z-50 p-4">
                    <div className="bg-white p-6 rounded-lg w-full max-w-md relative">
                        <button className="absolute top-3 right-3" onClick={handleCloseModal}><IoCloseOutline size={24} /></button>
                        <h2 className="text-lg font-semibold mb-4">{currentLocation ? "Edit Location" : "Add Location"}</h2>
                        <form onSubmit={handleSaveLocation} className="space-y-4">
                            <input name="locationName" defaultValue={currentLocation?.name || ""} className="input input-bordered w-full" placeholder="Name" required />
                            <textarea name="locationAddress" defaultValue={currentLocation?.address || ""} className="textarea textarea-bordered w-full" placeholder="Address" required />
                            <input name="locationState" defaultValue={currentLocation?.state || ""} className="input input-bordered w-full" placeholder="State" required />
                            <input name="locationCity" defaultValue={currentLocation?.city || ""} className="input input-bordered w-full" placeholder="City" required />
                            <button className="btn btn-primary w-full"><FiSave /> {currentLocation ? "Update" : "Save"}</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProfilePage;
