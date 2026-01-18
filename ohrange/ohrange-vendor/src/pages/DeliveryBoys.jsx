import React, { useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { axiosRequest } from '../utlis/axiosconfig';

function DeliveryBoys() {
    const [deliveryBoys, setDeliveryBoys] = useState([]);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSalaryFilter, setSelectedSalaryFilter] = useState('all');



    const salaryTypeOptions = [
        { value: 'all', label: 'All Types' },
        { value: 'salary', label: 'Salary' },
        { value: 'order', label: 'Per Order' }
    ];

    const fetchDeliveryBoys = async () => {
        setLoading(true);
        try {
            const res = await axiosRequest({ url: `/vendor/boys` });
            setDeliveryBoys(res || []);
            // toast.success('Delivery boys loaded successfully');
        } catch (err) {
            toast.error(`Failed to fetch delivery boys: ${err.message || 'Unknown error'}`);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDeliveryBoys();
    }, []);

    const filteredDeliveryBoys = deliveryBoys.filter(boy => {
        // Search filter
        const matchesSearch =
            boy.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
            boy.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
            boy.phoneNumber.includes(searchTerm);

        // Status filter


        // Salary type filter
        const matchesSalaryType =
            selectedSalaryFilter === 'all' ||
            boy.salaryType === selectedSalaryFilter;

        return matchesSearch && matchesSalaryType;
    });

    const statusBadge = (isApproved) => {
        return isApproved ? (
            <span className="badge badge-success">Approved</span>
        ) : (
            <span className="badge badge-warning">Pending</span>
        );
    };

    const salaryTypeBadge = (type) => {
        return type === 'salary' ? (
            <span className="badge badge-primary">Salary</span>
        ) : (
            <span className="badge badge-secondary">Per Order</span>
        );
    };

    return (
        <div className="p-4 md:p-6">
            <Toaster position="top-right" />

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Delivery Boys</h1>
                    <p className="text-sm text-gray-500">Manage your delivery personnel</p>
                </div>

                <button
                    onClick={fetchDeliveryBoys}
                    className="btn btn-sm btn-outline"
                    disabled={loading}
                >
                    {loading ? 'Refreshing...' : 'Refresh'}
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="md:col-span-2">
                    <div className="relative">
                        <input
                            type="text"
                            placeholder="Search by name, email or phone..."
                            className="input input-bordered w-full pl-10"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5 absolute left-3 top-3 text-gray-400"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                            />
                        </svg>
                    </div>
                </div>


                <div>
                    <select
                        value={selectedSalaryFilter}
                        onChange={(e) => setSelectedSalaryFilter(e.target.value)}
                        className="select select-bordered w-full"
                    >
                        {salaryTypeOptions.map(option => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <span className="loading loading-spinner loading-lg text-primary"></span>
                </div>
            ) : filteredDeliveryBoys.length === 0 ? (
                <div className="card bg-base-100 shadow-sm">
                    <div className="card-body text-center py-12">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                        <h3 className="text-lg font-medium text-gray-600 mt-4">No delivery boys found</h3>
                        <p className="text-gray-500">Try adjusting your search or filters</p>
                        <button
                            onClick={fetchDeliveryBoys}
                            className="btn btn-primary mt-4"
                        >
                            Retry
                        </button>
                    </div>
                </div>
            ) : (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="table table-zebra">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="font-semibold text-gray-700">#</th>
                                    <th className="font-semibold text-gray-700">Delivery Boy</th>
                                    <th className="font-semibold text-gray-700">Contact</th>
                                    <th className="font-semibold text-gray-700">Status</th>
                                    <th className="font-semibold text-gray-700">Salary Type</th>
                                    <th className="font-semibold text-gray-700">Bank Details</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredDeliveryBoys.map((boy, index) => (
                                    <tr key={boy._id} className="hover:bg-gray-50">
                                        <td className="font-medium">{index + 1}</td>
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <div className="avatar">
                                                    <div className="mask mask-squircle w-12 h-12">
                                                        <img
                                                            src={boy.profileImage || 'https://dummyimage.com/80x80'}
                                                            alt={boy.username}
                                                            onError={(e) => {
                                                                e.target.onerror = null;
                                                                e.target.src = 'https://dummyimage.com/80x80';
                                                            }}
                                                        />
                                                    </div>
                                                </div>
                                                <div>
                                                    <p className="font-bold">{boy.username}</p>
                                                    <p className="text-sm text-gray-500">{boy.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <p className="font-medium">{boy.phoneNumber}</p>
                                        </td>
                                        <td>
                                            {statusBadge(boy.isApproved)}
                                        </td>
                                        <td>
                                            {salaryTypeBadge(boy.salaryType)}
                                        </td>
                                        <td>
                                            {boy.bankdetails?.length > 0 ? (
                                                <div className="text-sm">
                                                    <p>{boy.bankdetails[0].name}</p>
                                                    <p className="text-gray-500">****{boy.bankdetails[0].accountnumber.slice(-4)}</p>
                                                </div>
                                            ) : (
                                                <span className="text-gray-400">Not provided</span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
}

export default DeliveryBoys;