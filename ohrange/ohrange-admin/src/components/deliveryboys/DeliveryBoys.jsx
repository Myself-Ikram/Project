import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { hosturl } from '../constants/constant';
import {
    FiUser, FiMail, FiPhone, FiFileText, FiMapPin,
    FiCheck, FiClock, FiCreditCard, FiImage, FiX
} from 'react-icons/fi';
import { FaMotorcycle, FaRegIdCard, FaFileContract } from 'react-icons/fa';

const DeliveryBoyList = () => {
    const [deliveryBoys, setDeliveryBoys] = useState([]);
    const [vendors, setVendors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('pending');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedDeliveryBoy, setSelectedDeliveryBoy] = useState(null);
    const [showDetailsModal, setShowDetailsModal] = useState(false);
    const [showVendorModal, setShowVendorModal] = useState(false);
    const [selectedVendorId, setSelectedVendorId] = useState('');
    const [selectedPaymentType, setSelectedPaymentType] = useState(''); // New state for payment type

    const paymentTypes = ['salary', 'order']; // Define your payment types

    const token = localStorage.getItem('token');

    useEffect(() => {
        fetchDeliveryBoys();
        fetchVendors();
    }, [token]);

    const fetchDeliveryBoys = async () => {
        try {
            setLoading(true);
            const response = await axios.get(`${hosturl}/deliveryboys`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setDeliveryBoys(response.data.users);
        } catch (error) {
            console.error('Error fetching delivery boys:', error);
            // You might want to set an error state here to show a message to the user
        } finally {
            setLoading(false);
        }
    };

    const fetchVendors = async () => {
        try {
            const response = await axios.get(`${hosturl}/vendor/auth/allvendors`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setVendors(response.data);
        } catch (error) {
            console.error('Error fetching vendors:', error);
        }
    };

    const handleApproveClick = (deliveryBoy) => {
        setSelectedDeliveryBoy(deliveryBoy);
        setShowDetailsModal(false); // Close details modal
        setShowVendorModal(true); // Open vendor selection modal
        setSelectedPaymentType(''); // Reset payment type when opening modal
    };

    const handleApproveWithVendor = async () => {
        if (!selectedDeliveryBoy || !selectedVendorId || !selectedPaymentType) {
            alert('Please select a delivery boy, a vendor, and a payment type.');
            return;
        }

        try {
            const response = await axios.get(
                `${hosturl}/deliveryboys/approve/${selectedDeliveryBoy._id}?vendorId=${selectedVendorId}&type=${selectedPaymentType}`, // Added vendorId and type as query parameters
                { headers: { Authorization: `Bearer ${token}` } }
            );

            console.log("Approval response:", response.data);
            fetchDeliveryBoys();
            setShowVendorModal(false); // Close vendor modal on approval
            setSelectedVendorId(''); // Clear selected vendor
            setSelectedPaymentType(''); // Clear selected payment type
            setSelectedDeliveryBoy(null); // Clear selected delivery boy
        } catch (error) {
            console.error('Error approving delivery boy:', error);
            alert('Approval Failed: ' + (error.response?.data?.message || 'Could not approve delivery boy.'));
        }
    };

    const handleBlockToggle = async (deliveryBoyId, shouldBlock) => {
        try {
            const response = await axios.get(
                `${hosturl}/deliveryboys/disapprove/${deliveryBoyId}`,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            fetchDeliveryBoys();
            setShowDetailsModal(false);
        } catch (error) {
            console.error(`${shouldBlock ? 'Blocking' : 'Unblocking'} delivery boy failed:`, error);
        }
    };

    const filteredDeliveryBoys = deliveryBoys.filter(db => {
        const matchesFilter = filter === 'approved' ? db.isApproved : !db.isApproved;
        const matchesSearch = (db.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            db.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            db.phoneNumber?.includes(searchTerm));
        return matchesFilter && matchesSearch;
    });

    const viewDeliveryBoyDetails = (deliveryBoy) => {
        setSelectedDeliveryBoy(deliveryBoy);
        setShowDetailsModal(true);
    };

    const areDocumentsSubmitted = (deliveryBoy) => {
        return deliveryBoy.aadharimage && deliveryBoy.drivinglicense;
    };

    return (
        <div className="p-4 md:p-8 max-w-7xl mx-auto">
            {/* Header & Filter */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-2xl md:text-2xl font-bold text-gray-800 flex items-center gap-2">
                        <FaMotorcycle className="text-primary" />
                        Delivery Boy Management
                    </h1>
                    <p className="text-gray-600 mt-1">
                        {filter === 'approved' ? 'Approved Delivery Boys' : 'Pending Approvals'}
                    </p>
                </div>

                <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <FiUser className="text-gray-400" />
                        </div>
                        <input
                            type="text"
                            placeholder="Search by name, email, or phone..."
                            className="input input-bordered pl-10 w-full"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="flex gap-2">
                        <button
                            className={`btn ${filter === 'pending' ? 'btn-primary' : 'btn-outline'} gap-2`}
                            onClick={() => setFilter('pending')}
                        >
                            <FiClock />
                            Pending
                        </button>
                        <button
                            className={`btn ${filter === 'approved' ? 'btn-success' : 'btn-outline'} gap-2`}
                            onClick={() => setFilter('approved')}
                        >
                            <FiCheck />
                            Approved
                        </button>
                    </div>
                </div>
            </div>

            {/* Delivery Boy Table */}
            <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
                <div className="overflow-x-auto">
                    <table className="table w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th>Delivery Boy</th>
                                <th>Contact</th>
                                <th>Status</th>
                                <th>Documents</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan={5} className="text-center py-8">
                                        <span className="loading loading-spinner loading-lg text-primary"></span>
                                        <p className="text-gray-500 mt-2">Loading delivery boys...</p>
                                    </td>
                                </tr>
                            ) : filteredDeliveryBoys.length > 0 ? (
                                filteredDeliveryBoys.map((deliveryBoy) => (
                                    <tr key={deliveryBoy._id} className="hover:bg-gray-50">
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <div className="avatar placeholder">
                                                    <div className="bg-neutral text-neutral-content rounded-full w-10">
                                                        <span>{deliveryBoy.username ? deliveryBoy.username.charAt(0).toUpperCase() : 'N/A'}</span>
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="font-medium">{deliveryBoy.username || 'N/A'}</div>
                                                    <div className="text-sm text-gray-500">{deliveryBoy.email || 'N/A'}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="text-sm">
                                                <p className="flex items-center gap-1"><FiPhone /> {deliveryBoy.phoneNumber || 'N/A'}</p>
                                            </div>
                                        </td>
                                        <td>
                                            <span className={`badge ${deliveryBoy.isApproved ? 'badge-success' : 'badge-warning'}`}>
                                                {deliveryBoy.isApproved ? 'Approved' : 'Pending'}
                                            </span>
                                            {deliveryBoy.isBlocked && (
                                                <span className="badge badge-error ml-2">Blocked</span>
                                            )}
                                        </td>
                                        <td>
                                            {areDocumentsSubmitted(deliveryBoy) ? (
                                                <span className="text-success flex items-center gap-1">
                                                    <FiCheck /> Submitted
                                                </span>
                                            ) : (
                                                <span className="text-warning flex items-center gap-1">
                                                    <FiClock /> Not Submitted
                                                </span>
                                            )}
                                        </td>
                                        <td>
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => viewDeliveryBoyDetails(deliveryBoy)}
                                                    className="btn btn-sm btn-outline gap-1"
                                                >
                                                    <FiImage />
                                                    Details
                                                </button>
                                                {!deliveryBoy.isApproved && areDocumentsSubmitted(deliveryBoy) && (
                                                    <button
                                                        onClick={() => handleApproveClick(deliveryBoy)}
                                                        className="btn btn-sm btn-success gap-1"
                                                    >
                                                        <FiCheck />
                                                        Approve
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={5} className="text-center py-8">
                                        <div className="text-gray-400 mb-2">
                                            <FaMotorcycle size={32} className="mx-auto" />
                                        </div>
                                        <h3 className="text-gray-700 font-medium">No delivery boys found</h3>
                                        <p className="text-gray-500">Try adjusting your search or filter</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Delivery Boy Details Modal */}
            {showDetailsModal && selectedDeliveryBoy && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-black/30">
                    <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
                        {/* Modal Header */}
                        <div className="sticky top-0 bg-white z-10 p-6 border-b border-gray-200 flex justify-between items-center">
                            <div>
                                <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                                    <div className="avatar placeholder">
                                        <div className="bg-primary text-primary-content rounded-full w-12">
                                            <span className="text-xl">{selectedDeliveryBoy.username ? selectedDeliveryBoy.username.charAt(0).toUpperCase() : 'N/A'}</span>
                                        </div>
                                    </div>
                                    <span>{selectedDeliveryBoy.username || 'N/A'}</span>
                                </h2>
                                <p className="text-gray-500 mt-1">{selectedDeliveryBoy.email || 'N/A'}</p>
                            </div>
                            <button
                                onClick={() => setShowDetailsModal(false)}
                                className="btn btn-circle btn-sm btn-ghost"
                            >
                                <FiX size={20} />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 space-y-6">
                            {/* Basic Info Section */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="card bg-gray-50 p-5 rounded-lg">
                                    <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-gray-700">
                                        <FiUser />
                                        Basic Information
                                    </h3>
                                    <div className="space-y-3">
                                        <div>
                                            <p className="text-sm text-gray-500">Phone Number</p>
                                            <p className="font-medium flex items-center gap-2">
                                                <FiPhone />
                                                {selectedDeliveryBoy.phoneNumber || 'Not provided'}
                                            </p>
                                        </div>
                                        {selectedDeliveryBoy.isApproved && selectedDeliveryBoy.vendorId && (
                                            <div>
                                                <p className="text-sm text-gray-500 mb-2">Assigned Vendor</p>
                                                <p className="font-medium flex items-center gap-2 mb-2">
                                                    <FiUser />
                                                    {selectedDeliveryBoy.vendorId.username || 'N/A'}
                                                </p>
                                                <p className="font-medium flex items-center gap-2 mb-2">
                                                    <FiPhone />
                                                    {selectedDeliveryBoy.vendorId.phoneNumber || 'N/A'}
                                                </p>
                                                <p className="font-medium flex items-center gap-2">
                                                    <FiCreditCard />
                                                    {selectedDeliveryBoy?.salaryType || 'N/A'}
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Documents Section */}
                                <div className="card bg-gray-50 p-5 rounded-lg">
                                    <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-gray-700">
                                        <FaFileContract />
                                        Documents
                                    </h3>
                                    <div className="space-y-3">
                                        <div>
                                            <p className="text-sm text-gray-500">Aadhar Card</p>
                                            {selectedDeliveryBoy.aadharimage ? (
                                                <a
                                                    href={`${hosturl}/${selectedDeliveryBoy.aadharimage}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="btn btn-sm btn-outline w-full gap-1"
                                                >
                                                    <FiImage /> View Aadhar
                                                </a>
                                            ) : (
                                                <span className="text-gray-500">Not submitted</span>
                                            )}
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Driving License</p>
                                            {selectedDeliveryBoy.drivinglicense ? (
                                                <a
                                                    href={`${hosturl}/${selectedDeliveryBoy.drivinglicense}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="btn btn-sm btn-outline w-full gap-1"
                                                >
                                                    <FiImage /> View License
                                                </a>
                                            ) : (
                                                <span className="text-gray-500">Not submitted</span>
                                            )}
                                        </div>
                                        <div>
                                            <p className="text-sm text-gray-500">Selfie / Profile Image</p>
                                            {selectedDeliveryBoy.profileImage ? (
                                                <a
                                                    href={`${hosturl}/${selectedDeliveryBoy.profileImage}`}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="btn btn-sm btn-outline w-full gap-1"
                                                >
                                                    <FiImage /> View Selfie
                                                </a>
                                            ) : (
                                                <span className="text-gray-500">Not submitted</span>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {/* Bank Details Section */}
                                {selectedDeliveryBoy.bankdetails && selectedDeliveryBoy.bankdetails.length > 0 && (
                                    <div className="card bg-gray-50 p-5 rounded-lg col-span-1 md:col-span-2">
                                        <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-gray-700">
                                            <FiCreditCard />
                                            Bank Details
                                        </h3>
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                            {selectedDeliveryBoy.bankdetails.map((bank, index) => (
                                                <div key={index} className="border-t pt-2 mt-2 border-gray-200">
                                                    <div>
                                                        <p className="text-sm text-gray-500">Account Holder Name</p>
                                                        <p className="font-medium">{bank.name || 'N/A'}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-gray-500">Account Number</p>
                                                        <p className="font-medium">{bank.accountnumber || 'N/A'}</p>
                                                    </div>
                                                    <div>
                                                        <p className="text-sm text-gray-500">IFSC Code</p>
                                                        <p className="font-medium">{bank.ifsc || 'N/A'}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4 flex justify-end gap-3">
                            <button
                                onClick={() => setShowDetailsModal(false)}
                                className="btn btn-outline"
                            >
                                Close
                            </button>

                            {/* Conditional Approve Button */}
                            {!selectedDeliveryBoy.isApproved && areDocumentsSubmitted(selectedDeliveryBoy) ? (
                                <button
                                    onClick={() => handleApproveClick(selectedDeliveryBoy)}
                                    className="btn btn-success gap-2"
                                >
                                    <FiCheck />
                                    Approve Delivery Boy
                                </button>
                            ) : <button
                                onClick={() => {
                                    handleBlockToggle(selectedDeliveryBoy._id, !selectedDeliveryBoy.isBlocked);
                                }}
                                className={`btn ${selectedDeliveryBoy.isBlocked ? 'btn-warning' : 'btn-error'} gap-2`}
                            >
                                <FiX />
                                {selectedDeliveryBoy.isBlocked ? 'Unblock Delivery Boy' : 'Block Delivery Boy'}
                            </button>}

                        </div>
                    </div>
                </div>
            )}

            {/* Vendor Selection Modal */}
            {showVendorModal && selectedDeliveryBoy && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-black/30">
                    <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[80vh] overflow-y-auto">
                        {/* Modal Header */}
                        <div className="sticky top-0 bg-white z-10 p-6 border-b border-gray-200 flex justify-between items-center">
                            <h2 className="text-xl font-bold text-gray-800">Select Vendor & Payment Type</h2>
                            <button
                                onClick={() => {
                                    setShowVendorModal(false);
                                    setSelectedVendorId('');
                                    setSelectedPaymentType(''); // Clear payment type on close
                                }}
                                className="btn btn-circle btn-sm btn-ghost"
                            >
                                <FiX size={20} />
                            </button>
                        </div>

                        {/* Modal Body */}
                        <div className="p-6 space-y-4">
                            <div>
                                <label htmlFor="vendor-select" className="block text-sm font-medium text-gray-700 mb-2">Select a Vendor:</label>
                                {vendors.length > 0 ? (
                                    <select
                                        id="vendor-select"
                                        className="select select-bordered w-full"
                                        value={selectedVendorId}
                                        onChange={(e) => setSelectedVendorId(e.target.value)}
                                    >
                                        <option value="" disabled>Select a Vendor</option>
                                        {vendors.map((vendor) => (
                                            <option key={vendor._id} value={vendor._id}>
                                                {vendor.username || vendor.email || 'Unnamed Vendor'}
                                            </option>
                                        ))}
                                    </select>
                                ) : (
                                    <p className="text-gray-500">No vendors available.</p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="payment-type-select" className="block text-sm font-medium text-gray-700 mb-2">Select Payment Type:</label>
                                <select
                                    id="payment-type-select"
                                    className="select select-bordered w-full"
                                    value={selectedPaymentType}
                                    onChange={(e) => setSelectedPaymentType(e.target.value)}
                                >
                                    <option value="" disabled>Select Payment Type</option>
                                    {paymentTypes.map((type) => (
                                        <option key={type} value={type}>
                                            {type.charAt(0).toUpperCase() + type.slice(1)} {/* Capitalize first letter */}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        {/* Modal Footer */}
                        <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4 flex justify-end gap-3">
                            <button
                                onClick={() => {
                                    setShowVendorModal(false);
                                    setSelectedVendorId('');
                                    setSelectedPaymentType(''); // Clear payment type on cancel
                                }}
                                className="btn btn-outline"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleApproveWithVendor}
                                className="btn btn-success"
                                disabled={!selectedVendorId || !selectedPaymentType} // Disable if no vendor or payment type is selected
                            >
                                Approve with Selected Options
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DeliveryBoyList;