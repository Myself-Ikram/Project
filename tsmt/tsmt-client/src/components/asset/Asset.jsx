import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FiSearch, FiTrash2, FiEdit, FiSend, FiArrowLeft } from 'react-icons/fi';
import { axiosRequest } from '../../utlis/axiosConfig';
import UploadAssetModal from './UploadCsvModalA';
import * as XLSX from 'xlsx';

const AssetsPage = () => {
    const navigate = useNavigate();
    const { projectId } = useParams();
    const [modalOpen, setModalOpen] = useState(false);

    const [assets, setAssets] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedItems, setSelectedItems] = useState(new Set());
    const [itemToDelete, setItemToDelete] = useState(null);

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    const fetchAssets = async () => {
        if (!projectId) return;
        try {
            console.log("Fetching assets for project:", projectId);
            const response = await axiosRequest({
                url: `/project/assests/${projectId}`,
                method: 'GET',
            });
            setAssets(Array.isArray(response) ? response : []);
        } catch (error) {
            console.error("Failed to fetch assets:", error);
            setAssets([]);
        }
    };

    useEffect(() => {
        fetchAssets();
    }, [projectId]);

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

    // Filter for only items that can be selected
    const selectableItems = paginatedAssets.filter(
        item => item.status !== 'pending' && item.status !== 'completed'
    );

    const handleSelectAll = (e) => {
        if (e.target.checked) {
            const allSelectableIds = new Set(selectableItems.map(item => item._id));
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

    const handleDelete = (item) => {
        setItemToDelete(item);
        document.getElementById('delete_asset_modal').showModal();
    };

    const handleAdd = () => {
        navigate(`/project/asset/form/${projectId}/new`);
    };

    const confirmDelete = async () => {
        if (itemToDelete) {
            try {
                await axiosRequest({
                    url: `/project/assests/${itemToDelete._id}`,
                    method: "DELETE",
                });
                setAssets(prev => prev.filter(item => item._id !== itemToDelete._id));
                setSelectedItems(prev => {
                    const newSelection = new Set(prev);
                    newSelection.delete(itemToDelete._id);
                    return newSelection;
                });
            } catch (error) {
                console.error(`Failed to delete asset ${itemToDelete._id}:`, error);
                alert("An error occurred while deleting the asset.");
            } finally {
                setItemToDelete(null);
                document.getElementById('delete_asset_modal').close();
            }
        }
    };

    const handleSendAudit = async () => {
        if (selectedItems.size === 0) {
            alert("Please select at least one asset to send for audit.");
            return;
        }
        const ids = Array.from(selectedItems);
        try {
            console.log("Sending selected assets for audit:", ids);
            await axiosRequest({
                url: '/project/assests/update/pending',
                method: 'POST',
                data: { ids }
            });
            alert(`Successfully sent ${ids.length} asset(s) for audit.`);
            await fetchAssets();
            setSelectedItems(new Set()); // Clear selection after sending
        } catch (error) {
            console.error("Failed to send assets for audit:", error);
            alert("An error occurred while sending the assets for audit. Please try again.");
        }
    };

    const handleExport = () => {
        const assetsToExport = filteredAssets.map(item => ({
            'Location': item.location?.name || 'N/A',
            'Asset Code': item.assetCode,
            'Category': item.category?.name || 'N/A',
            'Condition': item.physicalCondition,
            'Floor to Sheet': item.floortosheet ? 'Yes' : 'No',
        }));

        const worksheet = XLSX.utils.json_to_sheet(assetsToExport);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Assets');

        worksheet['!cols'] = [
            { wch: 20 }, // Location
            { wch: 15 }, // Asset Code
            { wch: 15 }, // Category
            { wch: 15 }, // Condition
            { wch: 15 }, // Floor to Sheet
        ];

        XLSX.writeFile(workbook, 'AssetsExport.xlsx');
    };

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
                    <div className="flex items-center gap-2">
                        <button onClick={handleExport} className="btn btn-ghost">
                            <img src="https://img.icons8.com/color/48/microsoft-excel-2019--v1.png" alt="Excel Icon" className="h-6 w-6" />
                            <span className='hidden sm:inline font-bold text-green-700'>Export</span>
                        </button>

                        <button onClick={() => setModalOpen(true)}
                            className="btn bg-blue-600 hover:bg-blue-700 text-white border-none">Upload CSV</button>
                        <button onClick={handleAdd} className="btn btn-secondary">Add New</button>
                    </div>
                </div>

                {/* Table Container */}
                <div className="overflow-x-auto w-full max-h-[60vh] relative">
                    <table className="table table-pin-rows table-sm md:table-md w-full">
                        <thead className="text-sm text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th className="p-2">
                                    <label>
                                        {/* <input
                                            type="checkbox"
                                            className="checkbox checkbox-primary"
                                            onChange={handleSelectAll}
                                            checked={selectableItems.length > 0 && selectedItems.size === selectableItems.length}
                                            disabled={selectableItems.length === 0} // ✅ Disable if nothing selectable
                                        /> */}
                                        <input
                                            type="checkbox"
                                            className="checkbox checkbox-primary"
                                            onChange={handleSelectAll}
                                            checked={selectableItems.length > 0 && selectedItems.size === selectableItems.length}
                                            disabled={selectableItems.length === 0} // ✅ Disable if nothing selectable
                                            ref={el => {
                                                if (el) {
                                                    el.indeterminate =
                                                        selectedItems.size > 0 &&
                                                        selectedItems.size < selectableItems.length;
                                                }
                                            }}
                                        />

                                    </label>
                                </th>
                                <th>Location</th>
                                <th>Asset Code</th>
                                <th>Category</th>
                                <th>Condition</th>
                                <th>Floor to Sheet</th>
                                <th>Operations</th>
                            </tr>
                        </thead>
                        <tbody>
                            {paginatedAssets.map((item) => {
                                const isCompletedOrPending = item.status === 'pending' || item.status === 'completed';
                                return (
                                    <tr key={item._id} className={`hover:bg-gray-100 ${isCompletedOrPending ? 'bg-gray-200 text-gray-500' : ''}`}>
                                        <td className="p-2">
                                            <label>
                                                <input
                                                    type="checkbox"
                                                    className="checkbox checkbox-primary"
                                                    checked={selectedItems.has(item._id) || isCompletedOrPending}
                                                    onChange={() => handleSelectItem(item._id)}
                                                    disabled={isCompletedOrPending}
                                                />
                                            </label>
                                        </td>
                                        <td>{item.location?.name}</td>
                                        <td>{item.assetCode}</td>
                                        <td>{item.category?.name}</td>
                                        <td>{item.physicalCondition}</td>
                                        <td>{item.floortosheet ? 'Yes' : 'No'}</td>
                                        <td className="flex items-center gap-4">
                                            {isCompletedOrPending ? (
                                                <span className="text-gray-400 cursor-not-allowed flex items-center gap-1"><FiEdit /> Edit</span>
                                            ) : (
                                                <Link
                                                    to={`/project/asset/form/${projectId}/${item._id}`}
                                                    state={{ itemData: item }}
                                                    className="text-blue-600 hover:text-blue-800 flex items-center gap-1"
                                                >
                                                    <FiEdit /> Edit
                                                </Link>
                                            )}
                                            <button
                                                onClick={() => handleDelete(item)}
                                                className="text-red-600 hover:text-red-800 flex items-center gap-1 disabled:text-gray-400 disabled:cursor-not-allowed"
                                                disabled={isCompletedOrPending}
                                            >
                                                <FiTrash2 /> Delete
                                            </button>
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                    {paginatedAssets.length === 0 && <p className="text-center p-4">No assets found.</p>}
                </div>

                {/* --- Bottom Bar --- */}
                <div className="mt-6 pt-4 border-t border-gray-200">
                    <div className="flex justify-between items-center mb-4">
                        <p className="font-semibold text-gray-700">Assets Selected: {selectedItems.size}</p>
                        <div className="join">
                            <button className="join-item btn" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>«</button>
                            <button className="join-item btn">{`Page ${currentPage} of ${totalPages || 1}`}</button>
                            <button className="join-item btn" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages || totalPages === 0}>»</button>
                        </div>
                    </div>
                    <div className="flex justify-center">
                        <button
                            className="btn bg-blue-600 hover:bg-blue-700 text-white border-none w-full md:w-auto disabled:bg-slate-400 disabled:text-slate-200"
                            onClick={handleSendAudit}
                            disabled={selectedItems.size === 0}
                        >
                            <FiSend />
                            Send for Audit
                        </button>
                    </div>
                </div>
            </div>

            {/* Delete Confirmation Modal */}
            <dialog id="delete_asset_modal" className="modal">
                <div className="modal-box">
                    <h3 className="font-bold text-lg">Confirm Deletion</h3>
                    <p className="py-4">Are you sure you want to delete asset <strong>{itemToDelete?.assetCode}</strong>? This action cannot be undone.</p>
                    <div className="modal-action">
                        <button className="btn mr-2" onClick={() => document.getElementById('delete_asset_modal').close()}>Cancel</button>
                        <button className="btn btn-error" onClick={confirmDelete}>Delete</button>
                    </div>
                </div>
                <form method="dialog" className="modal-backdrop"><button>close</button></form>
            </dialog>

            {/* Upload CSV Modal */}
            <UploadAssetModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                onSuccess={() => {
                    fetchAssets()
                }}
            />
        </div>
    );
};

export default AssetsPage;
