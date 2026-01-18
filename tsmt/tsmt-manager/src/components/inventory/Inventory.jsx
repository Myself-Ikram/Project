import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiSearch, FiEye, FiArrowLeft } from 'react-icons/fi';
import { axiosRequest } from '../../../utlis/axiosConfig';
import { hosturl } from '../constants/constant';

const InventoryPage = () => {
    const { projectId } = useParams();
    const navigate = useNavigate();

    // Core state
    const [inventory, setInventory] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedItems, setSelectedItems] = useState(new Set());
    const [loading, setLoading] = useState(true);
    const [viewModalOpen, setViewModalOpen] = useState(false);
    const [viewVehicle, setViewVehicle] = useState(null);
    const [previewImage, setPreviewImage] = useState(null);

    // Pagination
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // Assignment section
    const [statesData, setStatesData] = useState([]);
    const [auditors, setAuditors] = useState([]);
    const [allAuditors, setAllAuditors] = useState([]);
    const [selectedState, setSelectedState] = useState('');
    const [selectedCity, setSelectedCity] = useState('');
    const [selectedAuditor, setSelectedAuditor] = useState('');
    const [isAuditorLoading, setIsAuditorLoading] = useState(false);

    const openVehicleModal = (vehicle) => {
        setViewVehicle(vehicle);
        setViewModalOpen(true);
    };

    // --- Fetch Inventory ---
    const fetchInventory = async () => {
        setLoading(true);
        try {
            const data = await axiosRequest({ url: `/project/specific/any/${projectId}` });
            const mapped = (data?.data || []).map(item => ({
                id: item._id,
                location: item.location || "-",
                brandName: item.brand,
                vehicleModel: item.model,
                colour: item.colour || "-",
                engine: item.engineNo,
                vinChassisNo: item.chasisNo,
                vehicleRegNo: item.registrationNo,
                regDate: item.regisDate ? item.regisDate.slice(0, 10) : "-",
                financier: item.financier,
                purchaseBillNo: item.purchaseBillNo,
                purchaseDate: item.purchaseDate ? item.purchaseDate.slice(0, 10) : "-",
                costPrice: item.costPrice,
                vehicleUser: item.vehicleUser,
                ageing: item.ageing,
                details: item.details,
                status: item?.status,
                assignedAuditor: item.assignedAuditor,
                _raw: item,
            }));
            setInventory(mapped);
        } catch (err) {
            console.error("Failed to fetch inventory:", err);
            setInventory([]);
        }
        setLoading(false);
    };

    // Initial fetch
    useEffect(() => {
        fetchInventory();

        const fetchStates = async () => {
            try {
                const data = await axiosRequest({ url: '/admin/states' });
                setStatesData(data || []);
            } catch (error) {
                console.error("Failed to fetch states:", error);
            }
        };

        const fetchAllAuditors = async () => {
            setIsAuditorLoading(true);
            try {
                const response = await axiosRequest({ url: '/admin/staff/all/auditors' });
                setAllAuditors(response.data || []);
            } catch (error) {
                console.error("Failed to fetch all auditors:", error);
                setAllAuditors([]);
            } finally {
                setIsAuditorLoading(false);
            }
        };

        fetchStates();
        fetchAllAuditors();
    }, [projectId]);

    // City change
    const handleCityChange = (city) => {
        setSelectedCity(city);
        setSelectedAuditor('');
        const filterAuditor = allAuditors?.filter(i => i?.city === city);
        setAuditors(filterAuditor);
    };

    // Pagination & search
    const paginatedInventory = useMemo(() => {
        const filtered = inventory.filter(item =>
            (item.location?.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
            (item.vinChassisNo?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
            (item.vehicleRegNo?.toLowerCase() || '').includes(searchTerm.toLowerCase())
        );
        const startIndex = (currentPage - 1) * itemsPerPage;
        return filtered.slice(startIndex, startIndex + itemsPerPage);
    }, [inventory, searchTerm, currentPage]);

    const totalPages = Math.ceil(inventory.filter(item =>
        (item.location?.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
        (item.vinChassisNo?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
        (item.vehicleRegNo?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    ).length / itemsPerPage);

    // Audit Stats
    const auditStats = useMemo(() => {
        return {
            total: inventory.length,
            completed: inventory.filter(i => i.status === 'completed').length,
            pending: inventory.filter(i => i.status === 'pending').length,
            floorToList: 0
        };
    }, [inventory]);

    // Cities for state
    const citiesForSelectedState = useMemo(() => {
        if (!selectedState) return [];
        const state = statesData.find(s => s._id === selectedState);
        return state ? state.cities : [];
    }, [selectedState, statesData]);

    // Checkbox logic
    const handleSelectAll = (e) => {
        if (e.target.checked) {
            const allSelectableIds = new Set(
                paginatedInventory.filter(item => !item.assignedAuditor).map(item => item.id)
            );
            setSelectedItems(allSelectableIds);
        } else {
            setSelectedItems(new Set());
        }
    };

    const handleSelectItem = (itemId) => {
        const newSelection = new Set(selectedItems);
        if (newSelection.has(itemId)) {
            newSelection.delete(itemId);
        } else {
            newSelection.add(itemId);
        }
        setSelectedItems(newSelection);
    };

    const handleStateChange = (e) => {
        setSelectedState(e.target.value);
        setSelectedCity('');
        setSelectedAuditor('');
    };

    const handleAssignToStaff = async () => {
        const vehicleIds = Array.from(selectedItems);
        if (!selectedAuditor || vehicleIds.length === 0) {
            alert("Please select vehicles and an auditor.");
            return;
        }

        try {
            await axiosRequest({
                method: 'PATCH',
                url: '/project/vehicle/bulk/assign/auditor',
                data: { assignedAuditor: selectedAuditor, vehicleIds }
            });

            alert(`Successfully assigned ${vehicleIds.length} vehicles.`);
            setSelectedItems(new Set());
            setSelectedState('');
            setSelectedCity('');
            setSelectedAuditor('');
            fetchInventory();
        } catch (error) {
            console.error("Failed to assign vehicles:", error);
            alert("Error assigning vehicles.");
        }
    };

    return (
        <div className="p-4 md:p-8 bg-gray-100 min-h-screen">
            <div className="flex items-center gap-4 mb-6">
                <FiArrowLeft
                    className="text-3xl text-gray-800 cursor-pointer"
                    onClick={() => navigate(-1)}
                />
                <h1 className="text-3xl font-bold text-gray-800">Inventory</h1>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
                {/* Search */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
                    <div className="relative w-full md:w-1/3">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                            <FiSearch className="text-gray-400" />
                        </span>
                        <input
                            type="text"
                            placeholder="Search for Location, Chassis No, etc."
                            className="input input-bordered w-full pl-10"
                            value={searchTerm}
                            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                        />
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto w-full max-h-[60vh] relative">
                    <table className="table table-pin-rows table-pin-cols table-sm md:table-md w-full">
                        <thead className="text-sm text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th className="p-2">
                                    <label>
                                        <input
                                            type="checkbox"
                                            className="checkbox checkbox-primary"
                                            onChange={handleSelectAll}
                                            checked={paginatedInventory.length > 0 && selectedItems.size === paginatedInventory.length}
                                            ref={el => el && (el.indeterminate = selectedItems.size > 0 && selectedItems.size < paginatedInventory.length)}
                                        />
                                    </label>
                                </th>
                                <th>Location</th>
                                <th>Auditor</th>
                                <th>Brand Name</th>
                                <th>Vehicle Model</th>
                                <th>Colour</th>
                                <th>Engine</th>
                                <th>VIN / Chassis No</th>
                                <th>Vehicle Reg.No</th>
                                <th>Reg Date</th>
                                <th>Financier</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedInventory.map((item) => {
                                const isAssigned = !!item.assignedAuditor;
                                return (
                                    <tr key={item.id} className="hover:bg-gray-100">
                                        <td className="p-2">
                                            <label>
                                                <input
                                                    type="checkbox"
                                                    className="checkbox checkbox-primary"
                                                    checked={selectedItems.has(item.id) || isAssigned}
                                                    disabled={isAssigned}
                                                    onChange={() => handleSelectItem(item.id)}
                                                />
                                            </label>
                                        </td>
                                        <td>{item.location?.name}</td>
                                        <td className={`${isAssigned ? ' text-green-600' : ' text-red-600'}`}>
                                            {isAssigned ? `${item.assignedAuditor.name}` : 'Pending'}
                                        </td>
                                        <td>{item.brandName}</td>
                                        <td>{item.vehicleModel}</td>
                                        <td>{item.colour}</td>
                                        <td>{item.engine}</td>
                                        <td>{item.vinChassisNo}</td>
                                        <td>{item.vehicleRegNo}</td>
                                        <td>{item.regDate}</td>
                                        <td>{item.financier}</td>
                                        <td>{item.status}</td>
                                        <td>
                                            <button
                                                onClick={() => openVehicleModal(item._raw)}
                                                className="btn btn-xs btn-outline btn-info"
                                                title="View Details"
                                            >
                                                <FiEye />
                                            </button>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                    {loading && <p className="text-center p-4">Loading inventory...</p>}
                    {!loading && paginatedInventory.length === 0 && <p className="text-center p-4">No inventory found.</p>}
                </div>

                {/* Pagination */}
                <div className="flex justify-center mt-6">
                    <div className="join">
                        <button className="join-item btn" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>«</button>
                        <button className="join-item btn">{`Page ${currentPage} of ${totalPages || 1}`}</button>
                        <button className="join-item btn" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages || totalPages === 0}>»</button>
                    </div>
                </div>

                {/* Assignment Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 pt-6 border-t">
                    <div className="bg-white p-6 rounded-lg border border-gray-200">
                        <div className="space-y-3 text-gray-600">
                            <p>Total Cars to Audit: <span className="font-bold text-gray-800">{auditStats.total}</span></p>
                            <p>Cars Audited (Completed): <span className="font-bold text-green-600">{auditStats.completed}</span></p>
                            <p>Cars Pending Audit: <span className="font-bold text-yellow-600">{auditStats.pending}</span></p>
                            <p>Floor to List: <span className="font-bold text-gray-800">{auditStats.floorToList}</span></p>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-lg border border-gray-200">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">State:</label>
                                <select className="select select-bordered w-full" value={selectedState} onChange={handleStateChange}>
                                    <option value="" disabled>Select a State</option>
                                    {statesData.map(state => (
                                        <option key={state._id} value={state._id}>{state.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">City:</label>
                                <select className="select select-bordered w-full" value={selectedCity} onChange={(e) => handleCityChange(e.target.value)} disabled={!selectedState}>
                                    <option value="" disabled>Select a City</option>
                                    {citiesForSelectedState.map(city => (
                                        <option key={city._id} value={city.name}>{city.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Staff:</label>
                                <select className="select select-bordered w-full" value={selectedAuditor} onChange={(e) => setSelectedAuditor(e.target.value)} disabled={!selectedState || isAuditorLoading}>
                                    <option value="" disabled>{isAuditorLoading ? 'Loading Staff...' : 'Select Staff'}</option>
                                    {auditors.map(auditor => (
                                        <option key={auditor._id} value={auditor._id}>{auditor.name}</option>
                                    ))}
                                </select>
                            </div>
                            <button
                                className="btn bg-blue-600 hover:bg-blue-700 text-white border-none w-full"
                                onClick={handleAssignToStaff}
                                disabled={!selectedState || !selectedCity || !selectedAuditor || selectedItems.size === 0}
                            >
                                Assign ({selectedItems.size}) to Staff
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Vehicle View Modal */}
            {viewModalOpen && viewVehicle && (
                <dialog open className="modal modal-open">
                    <div className="modal-box max-w-5xl max-h-[90vh] overflow-y-auto relative">
                        <button
                            onClick={() => setViewModalOpen(false)}
                            className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2"
                            title="Close"
                        >
                            ✕
                        </button>

                        <h3 className="font-bold text-lg mb-4 text-gray-800">Vehicle Details</h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
                            <p><strong>Brand:</strong> {viewVehicle.brand}</p>
                            <p><strong>Model:</strong> {viewVehicle.model}</p>
                            <p><strong>Engine No:</strong> {viewVehicle.engineNo}</p>
                            <p><strong>Chassis No:</strong> {viewVehicle.chasisNo}</p>
                            <p><strong>Registration No:</strong> {viewVehicle.registrationNo}</p>
                            <p><strong>Location:</strong> {viewVehicle.location?.name}</p>
                            <p><strong>City:</strong> {viewVehicle.location?.city}</p>
                            <p><strong>State:</strong> {viewVehicle.location?.state}</p>
                            <p><strong>Financier:</strong> {viewVehicle.financier}</p>
                            <p>
                                <strong>Status:</strong>{" "}
                                <span className={`font-semibold ${viewVehicle.status === "completed" ? "text-green-600" : "text-yellow-600"}`}>
                                    {viewVehicle.status?.toUpperCase()}
                                </span>
                            </p>
                            <p><strong>Assigned Auditor:</strong> {viewVehicle?.assignedAuditor?.name || 'None'}</p>
                            <p><strong>Audit Remarks:</strong> {viewVehicle?.audit?.remarks || 'N/A'}</p>
                        </div>

                        {/* Audit Images */}
                        {viewVehicle.audit && (
                            <div className="mt-6">
                                <h4 className="font-semibold mb-2 text-gray-800">Audit Images:</h4>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {Object.entries(viewVehicle.audit).map(([key, value]) => {
                                        if (Array.isArray(value)) {
                                            return value.map((imgObj, idx) => (
                                                <div key={`${key}-${idx}`} className="border p-2 rounded shadow-sm bg-gray-50">
                                                    <p className="text-xs font-medium mb-1 capitalize text-gray-600">{key}</p>
                                                    <img
                                                        src={`${hosturl}${imgObj.image}`}
                                                        alt={`${key} - ${idx}`}
                                                        className="w-full h-40 object-cover rounded border cursor-pointer transition-transform hover:scale-105"
                                                        onClick={() => setPreviewImage(`${hosturl}${imgObj.image}`)}
                                                    />
                                                </div>
                                            ));
                                        }
                                        return null;
                                    })}
                                </div>
                            </div>
                        )}
                    </div>

                    {previewImage && (
                        <dialog open className="modal modal-open z-50">
                            <div className="modal-box max-w-5xl w-full p-2 bg-black relative">
                                <button
                                    onClick={() => setPreviewImage(null)}
                                    className="btn btn-sm btn-circle absolute right-2 top-2 bg-white text-black"
                                    title="Close"
                                >
                                    ✕
                                </button>

                                <img
                                    src={previewImage}
                                    alt="Preview"
                                    className="w-full h-auto max-h-[80vh] mx-auto object-contain rounded"
                                />
                            </div>
                        </dialog>
                    )}
                </dialog>
            )}
        </div>
    );
};

export default InventoryPage;
