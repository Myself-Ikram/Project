import React, { useState, useEffect } from "react";
import { FiEdit, FiTrash2, FiPlus } from "react-icons/fi";
import { IoClose } from "react-icons/io5";
import { axiosRequest } from "../../../utlis/axiosConfig";

const StatesCitiesCRUD = () => {
    const [states, setStates] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalMode, setModalMode] = useState(""); // "addState", "editState", "addCity", "editCity"
    const [formData, setFormData] = useState({ name: "" });
    const [selectedState, setSelectedState] = useState(null);
    const [editingCityId, setEditingCityId] = useState(null);
    const [localCities, setLocalCities] = useState([]);

    useEffect(() => {
        fetchStates();
    }, []);

    const fetchStates = async () => {
        setLoading(true);
        try {
            const data = await axiosRequest({ url: "/admin/states" });
            setStates(data);
        } catch (err) {
            setError(err.message || "Failed to fetch states.");
        } finally {
            setLoading(false);
        }
    };

    const handleCreateState = async (e) => {
        e.preventDefault();
        try {
            await axiosRequest({ url: "/admin/states", method: "POST", data: formData });
            closeModal();
            fetchStates();
        } catch (err) {
            setError(err.message || "Failed to create state.");
        }
    };

    const handleUpdateState = async (e) => {
        e.preventDefault();
        try {
            await axiosRequest({ url: `/admin/states/${selectedState._id}`, method: "PUT", data: formData });
            closeModal();
            fetchStates();
        } catch (err) {
            setError(err.message || "Failed to update state.");
        }
    };

    const handleDeleteState = async (stateId) => {
        if (window.confirm("Are you sure you want to delete this state and all its cities?")) {
            try {
                await axiosRequest({ url: `/admin/states/${stateId}`, method: "DELETE" });
                fetchStates();
            } catch (err) {
                setError(err.message || "Failed to delete state.");
            }
        }
    };

    const handleAddCity = async (e) => {
        e.preventDefault();
        if (!formData.name.trim()) return;
        try {
            const response = await axiosRequest({
                url: `/admin/states/${selectedState._id}/cities`,
                method: "POST",
                data: { name: formData.name },
            });
            const addedCity = response.city || { _id: Date.now().toString(), name: formData.name };
            setLocalCities(prev => [...prev, addedCity]);
            setFormData({ name: "" }); // clear input
        } catch (err) {
            setError(err.message || "Failed to add city.");
        }
    };

    const handleUpdateCity = async (e) => {
        e.preventDefault();
        try {
            await axiosRequest({
                url: `/admin/states/${selectedState._id}/cities/${editingCityId}`,
                method: "PUT",
                data: formData,
            });
            closeModal();
            fetchStates();
        } catch (err) {
            setError(err.message || "Failed to update city.");
        }
    };

    const handleDeleteCity = async (stateId, cityId) => {
        if (window.confirm("Are you sure you want to delete this city?")) {
            try {
                await axiosRequest({ url: `/admin/states/${stateId}/cities/${cityId}`, method: "DELETE" });
                fetchStates();
            } catch (err) {
                setError(err.message || "Failed to delete city.");
            }
        }
    };

    const openModal = (mode, state = null, cityId = null) => {
        setModalMode(mode);
        setSelectedState(state);
        if (state && cityId) {
            const cityToEdit = state.cities.find((city) => city._id === cityId);
            setFormData({ name: cityToEdit.name });
            setEditingCityId(cityId);
        } else if (state) {
            setFormData({ name: "" });
            setLocalCities(state.cities || []);
        } else {
            setFormData({ name: "" });
        }
        setIsModalOpen(true);
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setFormData({ name: "" });
        setSelectedState(null);
        setEditingCityId(null);
        setLocalCities([]);
        setError(null);
        fetchStates(); // Refresh data
    };

    const getModalTitle = () => {
        switch (modalMode) {
            case "addState":
                return "Add New State";
            case "editState":
                return "Edit State";
            case "addCity":
                return `Add Cities to ${selectedState?.name}`;
            case "editCity":
                return `Edit City in ${selectedState?.name}`;
            default:
                return "";
        }
    };

    const getFormSubmitHandler = () => {
        switch (modalMode) {
            case "addState":
                return handleCreateState;
            case "editState":
                return handleUpdateState;
            case "editCity":
                return handleUpdateCity;
            default:
                return () => {};
        }
    };

    return (
        <div className="p-6 bg-base-100 min-h-screen">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold">States & Cities</h2>
                <button className="btn btn-primary" onClick={() => openModal("addState")}>
                    <FiPlus /> Add State
                </button>
            </div>

            {error && <div className="alert alert-error mb-4">{error}</div>}

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <span className="loading loading-spinner loading-lg"></span>
                </div>
            ) : (
                <div className="overflow-x-auto shadow-xl rounded-box">
                    <table className="table w-full table-zebra">
                        <thead className="bg-base-200">
                            <tr>
                                <th className="w-1/3">State</th>
                                <th>Cities</th>
                                <th className="w-1/4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {states.length === 0 ? (
                                <tr>
                                    <td colSpan="3" className="text-center italic text-gray-400">
                                        No states found.
                                    </td>
                                </tr>
                            ) : (
                                states.map((state) => (
                                    <tr key={state._id}>
                                        <td className="font-semibold">{state.name}</td>
                                        <td>
                                            <div className="flex flex-wrap gap-2">
                                                {state.cities.length > 0 ? (
                                                    state.cities.map((city) => (
                                                        <div key={city._id} className="badge badge-outline">
                                                            {city.name}
                                                        </div>
                                                    ))
                                                ) : (
                                                    <span className="text-gray-500 italic">No cities</span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="text-right">
                                            <div className="flex gap-2 justify-end">
                                                <button className="btn btn-sm btn-outline btn-info" onClick={() => openModal("addCity", state)}>
                                                    <FiPlus /> City
                                                </button>
                                                <button className="btn btn-sm btn-outline btn-warning" onClick={() => openModal("editState", state)}>
                                                    <FiEdit />
                                                </button>
                                                <button className="btn btn-sm btn-outline btn-error" onClick={() => handleDeleteState(state._id)}>
                                                    <FiTrash2 />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}

      {isModalOpen && (
    <dialog id="state-city-modal" className="modal modal-open">
        <div className="modal-box relative">
            <button className="btn btn-sm btn-circle absolute right-4 top-4" onClick={closeModal}>
                <IoClose />
            </button>
            <h3 className="font-bold text-lg mb-4">{getModalTitle()}</h3>

            {/* Edit State Name (Only for editState or addState) */}
            {(modalMode === "editState" || modalMode === "addState") && (
                <form onSubmit={getFormSubmitHandler()}>
                    <div className="form-control mb-4">
                        <input
                            type="text"
                            placeholder="State Name"
                            className="input input-bordered w-full"
                            value={formData.name}
                            onChange={(e) => setFormData({ name: e.target.value })}
                            required
                        />
                    </div>
                    <div className="modal-action mb-6">
                        <button type="submit" className="btn btn-primary">Save State</button>
                    </div>
                </form>
            )}

            {/* Add/Edit Cities */}
            {(modalMode === "editState" || modalMode === "addCity") && selectedState && (
                <>
                    {/* Add City Form */}
                    <form onSubmit={handleAddCity}>
                        <div className="form-control mb-4">
                            <input
                                type="text"
                                placeholder="Enter city name"
                                className="input input-bordered w-full"
                                value={formData.name}
                                onChange={(e) => setFormData({ name: e.target.value })}
                                required
                            />
                        </div>
                        <div className="flex gap-2 justify-end mb-4">
                            <button type="submit" className="btn btn-primary">
                                <FiPlus /> Add City
                            </button>
                        </div>
                    </form>

                    {/* Cities List */}
                    <div>
                        <h4 className="font-semibold text-lg mb-2">Cities in {selectedState.name}</h4>
                        {selectedState.cities.length === 0 && localCities.length === 0 ? (
                            <p className="text-sm italic text-gray-500">No cities yet. Add one above.</p>
                        ) : (
                            <ul className="list-disc pl-5">
                                {[...selectedState.cities, ...localCities].map((city) => (
                                    <li key={city._id} className="flex justify-between items-center my-2">
                                        <span>{city.name}</span>
                                        <div className="flex gap-2">
                                            <button
                                                className="btn btn-xs btn-warning"
                                                onClick={() => openModal("editCity", selectedState, city._id)}
                                            >
                                                <FiEdit />
                                            </button>
                                            <button
                                                className="btn btn-xs btn-error"
                                                onClick={() => handleDeleteCity(selectedState._id, city._id)}
                                            >
                                                <FiTrash2 />
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </>
            )}

            {/* Close Modal */}
            <div className="modal-action mt-6">
                <button className="btn btn-secondary" onClick={closeModal}>
                    Done
                </button>
            </div>
        </div>
    </dialog>
)}

        </div>
    );
};

export default StatesCitiesCRUD;
