import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiSearch, FiArrowLeft } from 'react-icons/fi';
import { axiosRequest } from '../../../utlis/axiosConfig';

const AssetsPage = () => {
    const { projectId } = useParams();
    const navigate = useNavigate();

    // Core state for assets, search, and selection
    const [assets, setAssets] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedItems, setSelectedItems] = useState(new Set());
    const [loading, setLoading] = useState(true);

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // State for the new assignment section
    const [statesData, setStatesData] = useState([]);
    const [auditors, setAuditors] = useState([]);
    const [allAuditors, setAllAuditors] = useState([]); // To store all auditors

    const [selectedState, setSelectedState] = useState('');
    const [selectedCity, setSelectedCity] = useState('');
    const [selectedAuditor, setSelectedAuditor] = useState('');
    const [isAuditorLoading, setIsAuditorLoading] = useState(false);

    // --- DATA FETCHING ---

    const fetchAssets = async () => {
        if (!projectId) return;
        setLoading(true);
        try {
            const response = await axiosRequest({
                url: `/project/specific/any/${projectId}`,
                method: 'GET',
            });
            const mapped = (response?.data || []).map(item => ({
                ...item,
                id: item._id,
                assignedAuditor: item.assignedAuditor || null,
            }));
            setAssets(Array.isArray(mapped) ? mapped : []);
        } catch (error) {
            console.error("Failed to fetch assets:", error);
            setAssets([]);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchAssets();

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

    // --- MEMOIZED CALCULATIONS ---

    const filteredAssets = useMemo(() => {
        return assets.filter(item =>
            (item.location?.name?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
            (item.assetCode?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
            (item.asset?.toLowerCase() || '').includes(searchTerm.toLowerCase())
        );
    }, [assets, searchTerm]);

    const paginatedAssets = useMemo(() => {
        const startIndex = (currentPage - 1) * itemsPerPage;
        return filteredAssets.slice(startIndex, startIndex + itemsPerPage);
    }, [filteredAssets, currentPage]);

    const totalPages = Math.ceil(filteredAssets.length / itemsPerPage);

    const auditStats = useMemo(() => {
        return {
            total: assets.length,
            completed: assets.filter(i => i.status === 'completed').length,
            pending: assets.filter(i => i.status === 'pending' || !i.assignedAuditor).length,
            floorToList: assets.filter(i => i.floortosheet).length,
        };
    }, [assets]);

    const citiesForSelectedState = useMemo(() => {
        if (!selectedState) return [];
        const state = statesData.find(s => s._id === selectedState);
        return state ? state.cities : [];
    }, [selectedState, statesData]);

    // --- HANDLER FUNCTIONS ---

    const handleSelectAll = (e) => {
        if (e.target.checked) {
            const allSelectableIds = new Set(
                paginatedAssets
                    .filter(item => !item.assignedAuditor)
                    .map(item => item.id)
            );
            setSelectedItems(allSelectableIds);
        } else {
            setSelectedItems(new Set());
        }
    };

    const handleSelectItem = (itemId) => {
        const newSelection = new Set(selectedItems);
        newSelection.has(itemId) ? newSelection.delete(itemId) : newSelection.add(itemId);
        setSelectedItems(newSelection);
    };

    const handleStateChange = (e) => {
        setSelectedState(e.target.value);
        setSelectedCity('');
        setSelectedAuditor('');
        setAuditors([]);
    };

    const handleCityChange = (city) => {
        setSelectedCity(city);
        setSelectedAuditor('');
        const filteredAuditors = allAuditors?.filter(i => i?.city === city);
        setAuditors(filteredAuditors || []);
    };

    const handleAssignToStaff = async () => {
        const assetIds = Array.from(selectedItems);
        if (!selectedAuditor || assetIds.length === 0) {
            alert("Please select assets from the table and a staff member to assign.");
            return;
        }

        try {
            await axiosRequest({
                method: 'PATCH',
                url: '/project/assests/bulk/assign/auditor',
                data: {
                    assignedAuditor: selectedAuditor,
                    assetIds: assetIds,
                }
            });

            alert(`Successfully assigned ${assetIds.length} assets.`);
            setSelectedItems(new Set());
            setSelectedState('');
            setSelectedCity('');
            setSelectedAuditor('');
            fetchAssets();
        } catch (error) {
            console.error("Failed to assign assets:", error);
            alert("An error occurred during assignment. Please try again.");
        }
    };

    const unassignedItemsOnPage = paginatedAssets.filter(item => !item.assignedAuditor);

    return (
        <div className="p-4 md:p-8 bg-gray-100 min-h-screen">
            <div className="flex items-center gap-4 mb-6">
                <FiArrowLeft
                    className="text-3xl text-gray-800 cursor-pointer"
                    onClick={() => navigate(-1)}
                />
                <h1 className="text-3xl font-bold text-gray-800">Assets</h1>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
                {/* Top Action Bar */}
                <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
                    <div className="relative w-full md:w-1/3">
                        <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                            <FiSearch className="text-gray-400" />
                        </span>
                        <input
                            type="text"
                            placeholder="Search for Location, Asset No, Asset"
                            className="input input-bordered w-full pl-10"
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                            }}
                        />
                    </div>
                </div>

                {/* Table Container */}
                <div className="overflow-x-auto w-full max-h-[60vh] relative">
                    <table className="table table-pin-rows table-sm md:table-md w-full">
                        <thead className="text-sm text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th className="p-2">
                                    <label>
                                        <input
                                            type="checkbox"
                                            className="checkbox checkbox-primary"
                                            onChange={handleSelectAll}
                                            checked={unassignedItemsOnPage.length > 0 && selectedItems.size === unassignedItemsOnPage.length}
                                            ref={el => el && (el.indeterminate = selectedItems.size > 0 && selectedItems.size < unassignedItemsOnPage.length)}
                                        />
                                    </label>
                                </th>
                                <th>Location</th>
                                <th>Auditor</th>
                                <th>Asset Code</th>
                                <th>Category</th>
                                <th>Condition</th>
                                <th>Floor to Sheet</th>
                                <th>Status</th> {/* ✅ New column */}
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedAssets.map((item) => {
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
                                        <td className={isAssigned ? 'text-green-600' : 'text-red-600'}>
                                            {isAssigned ? item.assignedAuditor.name : 'Pending'}
                                        </td>
                                        <td>{item.assetCode}</td>
                                        <td>{item.category?.name}</td>
                                        <td>{item.physicalCondition}</td>
                                        <td>{item.floortosheet ? 'Yes' : 'No'}</td>
                                        <td>
                                            <span className={
                                                item.status === 'completed'
                                                    ? 'text-green-600 font-semibold'
                                                    : item.status === 'pending'
                                                        ? 'text-yellow-600 font-semibold'
                                                        : 'text-gray-500'
                                            }>
                                                {item.status || 'N/A'}
                                            </span>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                    {loading && <p className="text-center p-4">Loading assets...</p>}
                    {!loading && paginatedAssets.length === 0 && <p className="text-center p-4">No assets found.</p>}
                </div>

                {/* Pagination */}
                <div className="flex justify-center mt-6">
                    <div className="join">
                        <button className="join-item btn" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>«</button>
                        <button className="join-item btn">{`Page ${currentPage} of ${totalPages || 1}`}</button>
                        <button className="join-item btn" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages || totalPages === 0}>»</button>
                    </div>
                </div>

                {/* --- NEW ASSIGNMENT SECTION --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 pt-6 border-t">
                    {/* Left Panel: Stats */}
                    <div className="bg-white p-6 rounded-lg border border-gray-200">
                        <div className="space-y-3 text-gray-600">
                            <p>Total Assets to Audit: <span className="font-bold text-gray-800">{auditStats.total}</span></p>
                            <p>Assets Audited (Completed): <span className="font-bold text-green-600">{auditStats.completed}</span></p>
                            <p>Assets Pending Audit: <span className="font-bold text-yellow-600">{auditStats.pending}</span></p>
                            <p>Floor to List: <span className="font-bold text-gray-800">{auditStats.floorToList}</span></p>
                        </div>
                    </div>

                    {/* Right Panel: Assignment Form */}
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
                                <select className="select select-bordered w-full" value={selectedAuditor} onChange={(e) => setSelectedAuditor(e.target.value)} disabled={!selectedCity || isAuditorLoading}>
                                    <option value="" disabled>{isAuditorLoading ? 'Loading Staff...' : 'Select Staff'}</option>
                                    {auditors.map(auditor => (
                                        <option key={auditor._id} value={auditor._id}>{auditor.name}</option>
                                    ))}
                                </select>
                            </div>
                            <button
                                className="btn bg-blue-600 hover:bg-blue-700 text-white border-none w-full"
                                onClick={handleAssignToStaff}
                                disabled={!selectedCity || !selectedAuditor || selectedItems.size === 0}
                            >
                                Assign ({selectedItems.size}) to Staff
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default AssetsPage;
