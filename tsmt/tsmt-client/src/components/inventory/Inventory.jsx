import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom'; // <-- import useParams
import { FiSearch, FiTrash2, FiEdit, FiFileText, FiSend, FiArrowLeft } from 'react-icons/fi';
import UploadCsvModal from './UploadCsvModal';
import * as XLSX from "xlsx";
import { axiosRequest } from "../../utlis/axiosConfig";

// --- MOCK DATA ---
// (Mock data remains the same)
const generateMockData = (count) => {
    const sampleBrands = ['Toyota', 'Honda', 'Ford', 'Tesla', 'BMW', 'Audi'];
    const sampleModels = ['Camry', 'Civic', 'F-150', 'Model S', 'X5', 'A4'];
    const sampleColors = ['Red', 'Blue', 'Black', 'White', 'Silver'];
    return Array.from({ length: count }, (_, i) => ({
        id: 1001 + i,
        location: `City-${(i % 5) + 1}`,
        brandName: sampleBrands[i % sampleBrands.length],
        vehicleModel: sampleModels[i % sampleModels.length],
        colour: sampleColors[i % sampleColors.length],
        engine: `EN-G${1001 + i}`,
        vinChassisNo: `VIN${2024000 + i}`,
        vehicleRegNo: `KA-0${(i % 5) + 1}-AB-${1000 + i}`,
        regDate: `2023-05-${(i % 28) + 1}`,
        financier: (i % 3 === 0) ? 'Self' : `FinanceCorp-${(i % 2) + 1}`,
        purchaseBillNo: `BILL${9000 + i}`,
        purchaseDate: `2023-04-${(i % 28) + 1}`,
        costPrice: 1500000 + (i * 10000),
        vehicleUser: `User ${i + 1}`,
        ageing: `${30 + i} days`,
    }));
};

const INVENTORY_DATA = generateMockData(50);

const InventoryPage = () => {
    const navigate = useNavigate();
    const { projectId } = useParams();

    const [inventory, setInventory] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedItems, setSelectedItems] = useState(new Set());
    const [itemToDelete, setItemToDelete] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    // Pagination state
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;
    const fetchInventory = async () => {
        setLoading(true);
        try {
            const data = await axiosRequest({ url: `/project/vehicle/${projectId}` });
            // Map backend keys to frontend display keys

            const mapped = (data || []).map(item => ({
                id: item._id,
                location: item.location || "-", // show name if populated, else id or "-"
                brandName: item.brand,
                vehicleModel: item.model,
                colour: item.colour || "-", // If you add colour in schema, else show "-"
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
                _raw: item, // keep original for edit/delete if needed
            }));
            setInventory(mapped);
        } catch (err) {
            setInventory([]);
        }
        setLoading(false);
    };
    useEffect(() => {

        fetchInventory();
    }, [projectId]);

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

    const handleSelectAll = (e) => {
        if (e.target.checked) {
            const allItemIds = new Set(paginatedInventory.map(item => item.id));
            setSelectedItems(allItemIds);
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

    const handleDelete = (item) => {
        setItemToDelete(item);
        document.getElementById('delete_modal').showModal();
    };

    const confirmDelete = async () => {
        if (itemToDelete) {
            console.log(itemToDelete, 'del');

            try {
                await axiosRequest({
                    url: `/project/vehicle/${itemToDelete.id}`,
                    method: "DELETE"
                });
                setInventory(prev => prev.filter(item => item.id !== itemToDelete.id));
                setSelectedItems(prev => {
                    const newSelection = new Set(prev);
                    newSelection.delete(itemToDelete.id);
                    return newSelection;
                });
                setItemToDelete(null);
            } catch (err) {
                alert("Failed to delete vehicle.");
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
                url: '/project/vehicle/update/pending',
                method: 'POST',
                data: { ids }
            });
            alert(`Successfully sent ${ids.length} asset(s) for audit.`);
            await fetchInventory();
            setSelectedItems(new Set()); // Clear selection after sending
        } catch (error) {
            console.error("Failed to send assets for audit:", error);
            alert("An error occurred while sending the assets for audit. Please try again.");
        }
    };

    // Export Excel Handler
    const handleExportExcel = () => {
        // Export all inventory, not just paginated
        const headers = [
            "location",
            "brandName",
            "vehicleModel",
            "colour",
            "engine",
            "vinChassisNo",
            "vehicleRegNo",
            "regDate",
            "financier",
            "purchaseBillNo",
            "purchaseDate",
            "costPrice",
            "vehicleUser",
            "ageing"
        ];
        const data = inventory.map(item => {
            const row = {};
            headers.forEach(h => row[h] = item[h]);
            return row;
        });
        const ws = XLSX.utils.json_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Inventory");
        XLSX.writeFile(wb, "inventory.xlsx");
    };

    const handleAdd = () => {
        navigate(`/project/inventory/form/${projectId}/new`);
    };
    const selectableItems = useMemo(() => {
        return paginatedInventory.filter(
            item => item.status !== "pending" && item.status !== "completed"
        );
    }, [paginatedInventory]);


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
                {/* Top Action Bar */}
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
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                            }}
                        />
                    </div>
                    <div className="flex items-center gap-2">
                        <button
                            className="btn btn-ghost text-green-600 font-bold"
                            onClick={handleExportExcel}
                        >
                            <FiFileText size={20} />
                            <span className='hidden sm:inline'>Export Excel</span>
                        </button>
                        <button
                            className="btn bg-blue-600 hover:bg-blue-700 text-white border-none"
                            onClick={() => setModalOpen(true)}
                        >
                            Upload CSV
                        </button>
                        <button onClick={handleAdd} className="btn btn-secondary">Add New</button>
                    </div>
                </div>

                {/* Table Container */}
                <div className="overflow-x-auto w-full max-h-[60vh] relative">
                    <table className="table table-pin-rows table-pin-cols table-sm md:table-md w-full">
                        {/* Head */}
                        <thead className="text-sm text-gray-700 uppercase bg-gray-50">
                            <tr>
                                <th className="p-2">
                                    <label>
                                        {/* <input
                                            type="checkbox"
                                            className="checkbox checkbox-primary"
                                            onChange={handleSelectAll}
                                            checked={selectedItems.size > 0 && selectedItems.size === paginatedInventory.length}
                                            ref={el => el && (el.indeterminate = selectedItems.size > 0 && selectedItems.size < paginatedInventory.length)}
                                        /> */}
                                        <input
                                            type="checkbox"
                                            className="checkbox checkbox-primary"
                                            onChange={handleSelectAll}
                                            checked={
                                                selectableItems.length > 0 &&
                                                selectedItems.size === selectableItems.length
                                            }
                                            disabled={selectableItems.length === 0} // ✅ disable if nothing selectable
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
                                <th>Brand Name</th>
                                <th>Vehicle Model</th>
                                <th>Colour</th>
                                <th>Engine</th>
                                <th>VIN / Chassis No</th>
                                <th>Vehicle Reg.No</th>
                                <th>Reg Date</th>
                                <th>Financier</th>
                                <th>Purchase Bill No</th>
                                <th>Purchase Date</th>
                                <th>Cost Price</th>
                                <th>Vehicle User</th>
                                <th>Ageing</th>
                                <th>Operations</th>
                            </tr>
                        </thead>
                        <tbody>
                            {/* Table body */}
                            {paginatedInventory.map((item) => {
                                const isCompletedOrPending = item.status === 'pending' || item.status === 'completed';
                                console.log(isCompletedOrPending, item.status, 'hi')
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
                                        <td>{item.brandName}</td>
                                        <td>{item.vehicleModel}</td>
                                        <td>{item.colour}</td>
                                        <td>{item.engine}</td>
                                        <td>{item.vinChassisNo}</td>
                                        <td>{item.vehicleRegNo}</td>
                                        <td>{item.regDate}</td>
                                        <td>{item.financier}</td>
                                        <td>{item.purchaseBillNo}</td>
                                        <td>{item.purchaseDate}</td>
                                        <td>{`₹${item.costPrice.toLocaleString()}`}</td>
                                        <td>{item.vehicleUser}</td>
                                        <td>{item.ageing}</td>
                                        <td className="flex items-center gap-4">
                                            {isCompletedOrPending ? (
                                                <span className="text-gray-400 cursor-not-allowed flex items-center gap-1"><FiEdit /> Edit</span>
                                            ) : (
                                                <Link
                                                    to={{
                                                        pathname: `/project/inventory/form/${projectId}/${item.id}`,
                                                    }}
                                                    state={{ item }}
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
                                    </tr>)
                            }
                            )}
                        </tbody>
                    </table>
                    {paginatedInventory.length === 0 && <p className="text-center p-4">No inventory found.</p>}
                </div>

                {/* Pagination */}
                <div className="flex justify-center mt-6">
                    <div className="join">
                        <button
                            className="join-item btn"
                            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                        >«</button>
                        <button className="join-item btn">{`Page ${currentPage} of ${totalPages}`}</button>
                        <button
                            className="join-item btn"
                            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                            disabled={currentPage === totalPages}
                        >»</button>
                    </div>
                </div>

                {/* Send for Audit Button Section */}
                <div className="flex justify-center mt-6 pt-4 border-t border-gray-200">
                    {/* --- UPDATED: Button with fixed color and explicit disabled styles --- */}
                    <button
                        className="btn bg-blue-600 hover:bg-blue-700 text-white border-none w-full md:w-auto disabled:bg-slate-400 disabled:text-slate-200"
                        onClick={handleSendAudit}
                        disabled={selectedItems.size === 0}
                    >
                        <FiSend />
                        Send ({selectedItems.size}) for Audit
                    </button>
                </div>
            </div>

            {/* Delete Confirmation Modal (remains the same) */}
            <dialog id="delete_modal" className="modal">
                <div className="modal-box">
                    <h3 className="font-bold text-lg">Confirm Deletion</h3>
                    <p className="py-4">
                        Are you sure you want to delete Vehicle <strong>{itemToDelete?.vinChassisNo}</strong>? This action cannot be undone.
                    </p>
                    <div className="modal-action">
                        <form method="dialog">
                            <button className="btn mr-2">Cancel</button>
                            <button className="btn btn-error" onClick={confirmDelete}>Delete</button>
                        </form>
                    </div>
                </div>
                <form method="dialog" className="modal-backdrop">
                    <button>close</button>
                </form>
            </dialog>

            {/* Upload CSV Modal */}
            <UploadCsvModal
                open={modalOpen}
                onClose={() => setModalOpen(false)}
                onSuccess={() => {
                    fetchInventory()
                }}
            />
        </div>
    );
};

export default InventoryPage;
