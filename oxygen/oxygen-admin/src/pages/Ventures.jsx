import React, { useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { axiosRequest } from '../utlis/axiosconfig';
import { useNavigate } from 'react-router-dom';
import { hosturl } from '../components/constants/constant';

function Ventures() {
    const [ventures, setVentures] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [selectedVenture, setSelectedVenture] = useState(null);
    const navigate = useNavigate();

    const [ventureForm, setVentureForm] = useState({
        name: '',
        description: '',
        location: '',
        unitSize: '',
        unitSizeType: 'sqft',
        developmentSizeType: 'sqft',
        developmentSize: '',
        image: null,
        isLive: true,
        locationUrl: '',
        height: '', // initially empty
        width: '',  // initially empty
    });

    const fetchVentures = async () => {
        setLoading(true);
        try {
            const res = await axiosRequest({ url: '/admin/ventures' });
            setVentures(res || []);
        } catch (err) {
            toast.error(`Failed to fetch ventures: ${err.message || 'Unknown error'}`);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVentures();
    }, []);

    const handleOpenModal = (venture = null) => {
        setEditMode(!!venture);
        setSelectedVenture(venture);
        setVentureForm(
            venture || {
                name: '',
                description: '',
                location: '',
                unitSize: '',
                developmentSize: '',
                image: null,
                isLive: true,
                height: '',
                width: '',
                locationUrl: '',
                unitSizeType: 'sqft',
                developmentSizeType: 'sqft',
            }
        );
        setModalOpen(true);
    };

    const handleCloseModal = () => {
        setModalOpen(false);
        setVentureForm({
            name: '',
            description: '',
            location: '',
            unitSize: '',
            developmentSize: '',
            image: null,
            isLive: true,
            height: '',
            width: '',
            locationUrl: '',
            unitSizeType: 'sqft',
            developmentSizeType: 'sqft',
        });

        setSelectedVenture(null);
        setEditMode(false);
    };

    const handleInputChange = (e) => {
        const { name, value, files, type } = e.target;
        if (name === 'image') {
            setVentureForm((prev) => ({ ...prev, [name]: files[0] }));
        } else {
            setVentureForm((prev) => ({
                ...prev,
                [name]: type === 'number' ? value : value,
            }));
        }
    };


    const handleSubmit = async () => {
        const height = parseInt(ventureForm.height);
        const width = parseInt(ventureForm.width);

        if (isNaN(height) || height < 600) {
            toast.error('Height must be a number and at least 600');
            return;
        }

        if (isNaN(width) || width < 600) {
            toast.error('Width must be a number and at least 600');
            return;
        }

        const formData = new FormData();
        for (const key in ventureForm) {
            formData.append(key, ventureForm[key]);
        }

        try {
            if (editMode && selectedVenture) {
                await axiosRequest({
                    url: `/admin/ventures/${selectedVenture._id}`,
                    method: 'PATCH',
                    data: formData,
                });
                toast.success('Venture updated successfully');
            } else {
                await axiosRequest({
                    url: '/admin/ventures',
                    method: 'POST',
                    data: formData,
                });
                toast.success('Venture added successfully');
            }
            fetchVentures();
            handleCloseModal();
        } catch (err) {
            toast.error(`Error: ${err.message || 'Operation failed'}`);
        }
    };


    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this venture?')) return;
        try {
            await axiosRequest({
                url: `/admin/ventures/${id}`,
                method: 'DELETE',
            });
            toast.success('Venture deleted successfully');
            fetchVentures();
        } catch (err) {
            toast.error(`Error: ${err.message || 'Delete failed'}`);
        }
    };

    const handleToggleIsLive = async (venture) => {
        try {
            await axiosRequest({
                url: `/admin/ventures/${venture._id}`,
                method: 'PATCH',
                data: { isLive: !venture.isLive },
            });
            toast.success(`Venture is now ${!venture.isLive ? 'live' : 'not live'}`);
            fetchVentures();
        } catch (err) {
            toast.error('Failed to toggle isLive');
        }
    };

    const filteredVentures = ventures.filter((venture) =>
        venture.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="p-4 md:p-6">
            <Toaster position="top-right" />
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Ventures</h1>
                    <p className="text-sm text-gray-500">Manage all your real estate ventures</p>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => handleOpenModal()} className="btn btn-sm btn-primary">
                        + Add Venture
                    </button>
                    <button onClick={fetchVentures} className="btn btn-sm btn-outline" disabled={loading}>
                        {loading ? 'Refreshing...' : 'Refresh'}
                    </button>
                </div>
            </div>

            <div className="mb-6">
                <input
                    type="text"
                    placeholder="Search ventures by name..."
                    className="input input-bordered w-full"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <span className="loading loading-spinner loading-lg text-primary"></span>
                </div>
            ) : filteredVentures.length === 0 ? (
                <div className="text-center py-20 text-gray-500">
                    No ventures found. Try searching or adding a new one.
                </div>
            ) : (
                <div className="overflow-x-auto bg-white rounded-xl shadow-sm border">
                    <table className="table table-zebra">
                        <thead className="bg-gray-50">
                            <tr>
                                <th>#</th>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Location</th>
                                <th>Unit</th>
                                <th>Development</th>
                                <th>Design</th>
                                <th>Mark</th>
                                <th>Other</th>
                                <th>Is Live</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredVentures.map((venture, index) => (
                                <tr key={venture._id}>
                                    <td>{index + 1}</td>
                                    <td>
                                        <img
                                            src={`${hosturl}${venture.image}` || 'https://dummyimage.com/100x80'}
                                            alt="venture"
                                            className="w-16 h-12 object-cover rounded"
                                        />
                                    </td>
                                    <td>{venture.name}</td>
                                    <td>{venture.location}</td>
                                    <td>{venture.unitSize}{venture.unitSizeType}</td>
                                    <td>{venture.developmentSize}{venture.developmentSizeType}</td>
                                    <td>
                                        <button
                                            onClick={() =>
                                                navigate(`/ventures/design/${venture._id}`, {
                                                    state: {
                                                        id: venture._id,
                                                        height: venture.height,
                                                        width: venture.width,
                                                    },
                                                })
                                            }
                                            className="btn btn-xs btn-outline btn-info"
                                        >
                                            View
                                        </button>
                                    </td>
                                    <td>
                                        <button
                                            onClick={() =>
                                                navigate(`/ventures/plots/${venture._id}`, {
                                                    state: {
                                                        id: venture._id,
                                                        height: venture.height,
                                                        width: venture.width,
                                                    },
                                                })
                                            }
                                            className="btn btn-xs btn-outline btn-info"
                                        >
                                            View
                                        </button>
                                    </td>
                                    <td>
                                        <button
                                            onClick={() =>
                                                navigate(`/faqs/${venture._id}`, {
                                                    state: {
                                                        id: venture._id,
                                                        // height: venture.height,
                                                        // width: venture.width,
                                                    },
                                                })
                                            }
                                            className="btn btn-xs btn-outline btn-info"
                                        >
                                            View
                                        </button>
                                    </td>
                                    <td>
                                        <input
                                            type="checkbox"
                                            className="toggle toggle-success"
                                            checked={venture.isLive}
                                            onChange={() => handleToggleIsLive(venture)}
                                        />
                                    </td>
                                    <td className="flex flex-wrap gap-2">
                                        <button
                                            onClick={() => handleOpenModal(venture)}
                                            className="btn btn-xs btn-outline btn-primary"
                                        >
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(venture._id)}
                                            className="btn btn-xs btn-outline btn-error"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {/* Modal */}
            {modalOpen && (
                <div className="fixed inset-0 z-50 bg-opacity-40 flex items-center justify-center p-4"> {/* Added p-4 for some padding on small screens */}
                    <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-4xl relative overflow-y-auto max-h-[90vh]"> {/* Increased max-w and added overflow-y-auto and max-h */}
                        <h2 className="text-xl font-bold mb-4">
                            {editMode ? 'Edit Venture' : 'Add Venture'}
                        </h2>

                        <div className="flex flex-col md:flex-row gap-6"> {/* Main container for two sections */}
                            {/* Section 1: Venture Name to Width */}
                            <div className="flex-1 grid grid-cols-1 gap-4"> {/* flex-1 makes it take available space */}
                                {/* Venture Name */}
                                <div>
                                    <label htmlFor="ventureName" className="label">
                                        <span className="label-text">Venture Name</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="name"
                                        id="ventureName"
                                        placeholder="e.g., Green Meadows Apartments"
                                        className="input input-bordered w-full"
                                        value={ventureForm.name}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                {/* Location */}
                                <div>
                                    <label htmlFor="location" className="label">
                                        <span className="label-text">Location</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="location"
                                        id="location"
                                        placeholder="e.g., Mumbai, India"
                                        className="input input-bordered w-full"
                                        value={ventureForm.location}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                {/* Unit Size and Selector */}
                                <div className="flex flex-col">
                                    <label htmlFor="unitSize" className="label">
                                        <span className="label-text">Unit Size</span>
                                    </label>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            name="unitSize"
                                            id="unitSize"
                                            placeholder="e.g., 1200"
                                            className="input input-bordered w-full"
                                            value={ventureForm.unitSize}
                                            onChange={handleInputChange}
                                        />
                                        <select
                                            name="unitSizeType"
                                            className="select select-bordered"
                                            value={ventureForm.unitSizeType}
                                            onChange={handleInputChange}
                                        >
                                            <option value="sqft">Square Feet (sq.ft)</option>
                                            <option value="sqyd">Square Yards (sq.yd)</option>
                                            <option value="sqm">Square Meters (sq.m)</option>
                                            <option value="acre">Acres</option>
                                            <option value="hectare">Hectares</option>
                                            <option value="gunta">Gunta</option>
                                            <option value="bigha">Bigha</option>
                                            <option value="katha">Katha</option>
                                            <option value="marla">Marla</option>
                                            <option value="kanal">Kanal</option>
                                            <option value="cent">Cent</option>
                                            <option value="grounds">Grounds</option>
                                            <option value="perch">Perch</option>
                                            <option value="rood">Rood</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Development Size and Selector */}
                                <div className="flex flex-col">
                                    <label htmlFor="developmentSize" className="label">
                                        <span className="label-text">Development Size</span>
                                    </label>
                                    <div className="flex gap-2">
                                        <input
                                            type="text"
                                            name="developmentSize"
                                            id="developmentSize"
                                            placeholder="e.g., 50000"
                                            className="input input-bordered w-full"
                                            value={ventureForm.developmentSize}
                                            onChange={handleInputChange}
                                        />
                                        <select
                                            name="developmentSizeType"
                                            className="select select-bordered"
                                            value={ventureForm.developmentSizeType}
                                            onChange={handleInputChange}
                                        >
                                            <option value="sqft">Square Feet (sq.ft)</option>
                                            <option value="sqyd">Square Yards (sq.yd)</option>
                                            <option value="sqm">Square Meters (sq.m)</option>
                                            <option value="acre">Acres</option>
                                            <option value="hectare">Hectares</option>
                                            <option value="gunta">Gunta</option>
                                            <option value="bigha">Bigha</option>
                                            <option value="katha">Katha</option>
                                            <option value="marla">Marla</option>
                                            <option value="kanal">Kanal</option>
                                            <option value="cent">Cent</option>
                                            <option value="grounds">Grounds</option>
                                            <option value="perch">Perch</option>
                                            <option value="rood">Rood</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Height */}
                                <div>
                                    <label htmlFor="height" className="label">
                                        <span className="label-text">Height (min 600)</span>
                                    </label>
                                    <input
                                        type="number"
                                        name="height"
                                        id="height"
                                        placeholder="e.g., 800"
                                        className="input input-bordered w-full"
                                        value={ventureForm.height}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                {/* Width */}
                                <div>
                                    <label htmlFor="width" className="label">
                                        <span className="label-text">Width (min 600)</span>
                                    </label>
                                    <input
                                        type="number"
                                        name="width"
                                        id="width"
                                        placeholder="e.g., 900"
                                        className="input input-bordered w-full"
                                        value={ventureForm.width}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </div>

                            {/* Section 2: Location URL to Is Live */}
                            <div className="flex-1 grid grid-cols-1 gap-4"> {/* flex-1 makes it take available space */}
                                {/* LocationUrl */}
                                <div>
                                    <label htmlFor="locationUrl" className="label">
                                        <span className="label-text">Location Url</span>
                                    </label>
                                    <input
                                        type="text"
                                        name="locationUrl"
                                        id="locationUrl"
                                        placeholder=""
                                        className="input input-bordered w-full"
                                        value={ventureForm.locationUrl}
                                        onChange={handleInputChange}
                                    />
                                </div>

                                {/* Description */}
                                <div> {/* Removed md:col-span-2 here as it's now in a single column within its section */}
                                    <label htmlFor="description" className="label">
                                        <span className="label-text">Description</span>
                                    </label>
                                    <textarea
                                        name="description"
                                        id="description"
                                        placeholder="Provide a detailed description of the venture..."
                                        className="textarea textarea-bordered w-full"
                                        value={ventureForm.description}
                                        onChange={handleInputChange}
                                    ></textarea>
                                </div>

                                {/* Current Image (only in edit mode) */}
                                {editMode && typeof ventureForm.image === 'string' && (
                                    <div> {/* Removed md:col-span-2 */}
                                        <p className="label-text mb-1">Current Image</p>
                                        <img
                                            src={`${hosturl}${ventureForm.image}`}
                                            alt="venture"
                                            className="w-16 h-12 object-cover rounded"
                                        />
                                    </div>
                                )}

                                {/* Image Upload */}
                                <div> {/* Removed md:col-span-2 */}
                                    <label htmlFor="image" className="label">
                                        <span className="label-text">Venture Image</span>
                                    </label>
                                    <input
                                        type="file"
                                        name="image"
                                        id="image"
                                        accept="image/*"
                                        className="file-input file-input-bordered w-full"
                                        onChange={handleInputChange}
                                    />
                                </div>

                                {/* Is Live Toggle */}
                                <label className="flex items-center gap-2"> {/* Removed md:col-span-2 */}
                                    <input
                                        type="checkbox"
                                        className="toggle toggle-success"
                                        checked={ventureForm.isLive}
                                        onChange={() =>
                                            setVentureForm((prev) => ({
                                                ...prev,
                                                isLive: !prev.isLive,
                                            }))
                                        }
                                    />
                                    <span className="text-sm font-medium">Is Live</span>
                                </label>
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 mt-6">
                            <button className="btn btn-ghost" onClick={handleCloseModal}>
                                Cancel
                            </button>
                            <button className="btn btn-primary" onClick={handleSubmit}>
                                {editMode ? 'Update' : 'Add'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Ventures;
