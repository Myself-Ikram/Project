import React, { useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { axiosRequest } from '../utlis/axiosconfig';

function Orders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [statusFilter, setStatusFilter] = useState('all');
    const [updatingStatus, setUpdatingStatus] = useState(false);
    const [selectedStatus, setSelectedStatus] = useState(null);

    const statusOptions = [
        'orderplaced',
        'processing',
        'assigned',
        'outfordelivery',
        'delivered'
    ];
    const shortOptions = [
        'orderplaced',
        'processing',

    ];

    const vendorId = localStorage.getItem('vendorId');

    const fetchOrders = async () => {
        setLoading(true);
        try {
            const res = await axiosRequest({ url: `/user/order/vendor/${vendorId}` });
            setOrders(res || []);
        } catch (err) {
            toast.error(`Failed to fetch orders: ${err.message || 'Unknown error'}`);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (vendorId) fetchOrders();
        else toast.error('Vendor ID not found in localStorage.');
    }, [vendorId]);

    const openModal = (order) => {
        setSelectedOrder(order);
        setSelectedStatus(order.orderStatus);
        setShowModal(true);
    };

    const closeModal = () => {
        setSelectedOrder(null);
        setSelectedStatus(null);
        setShowModal(false);
    };

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            setUpdatingStatus(true);
            await axiosRequest({
                url: `/user/order/status/${orderId}`,
                method: 'PATCH',
                data: { orderStatus: newStatus }
            });
            toast.success(`Order status updated to ${newStatus}`);
            fetchOrders(); // Refresh orders
        } catch (err) {
            toast.error(`Failed to update status: ${err.message || 'Unknown error'}`);
        } finally {
            setUpdatingStatus(false);
        }
    };

    const handleModalStatusUpdate = async () => {
        if (!selectedOrder || !selectedStatus) return;

        try {
            setUpdatingStatus(true);
            await axiosRequest({
                url: `/user/order/status/${selectedOrder._id}`,
                method: 'PATCH',
                data: { orderStatus: selectedStatus }
            });
            toast.success(`Order status updated to ${selectedStatus}`);
            fetchOrders(); // Refresh orders
            closeModal();
        } catch (err) {
            toast.error(`Failed to update status: ${err.message || 'Unknown error'}`);
        } finally {
            setUpdatingStatus(false);
        }
    };

    const filteredOrders = statusFilter === 'all'
        ? orders
        : orders.filter(order => order.orderStatus === statusFilter);

    const statusBadge = (status) => {
        const baseClasses = "badge font-medium text-xs capitalize";
        switch (status) {
            case 'orderplaced': return `${baseClasses} badge-info`;
            case 'processing': return `${baseClasses} badge-warning`;
            case 'assigned': return `${baseClasses} badge-primary`;
            case 'outfordelivery': return `${baseClasses} badge-secondary`;
            case 'delivered': return `${baseClasses} badge-success`;
            default: return `${baseClasses} badge-neutral`;
        }
    };

    return (
        <div className="p-4 md:p-6">
            <Toaster position="top-right" />

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
                <div>
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Orders Management</h1>
                    <p className="text-sm text-gray-500">View and manage your customer orders</p>
                </div>

                <div className="flex items-center gap-2">
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="select select-bordered select-sm w-full max-w-xs"
                    >
                        <option value="all">All Statuses</option>
                        {statusOptions.map(status => (
                            <option key={status} value={status}>
                                {status.charAt(0).toUpperCase() + status.slice(1)}
                            </option>
                        ))}
                    </select>
                    <button
                        onClick={fetchOrders}
                        className="btn btn-sm btn-outline"
                        disabled={loading}
                    >
                        {loading ? 'Refreshing...' : 'Refresh'}
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-64">
                    <span className="loading loading-spinner loading-lg text-primary"></span>
                </div>
            ) : filteredOrders.length === 0 ? (
                <div className="card bg-base-100 shadow-sm">
                    <div className="card-body text-center py-12">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                        <h3 className="text-lg font-medium text-gray-600 mt-4">No orders found</h3>
                        <p className="text-gray-500">When you receive orders, they'll appear here.</p>
                    </div>
                </div>
            ) : (
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="table table-zebra">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="font-semibold text-gray-700">Order #</th>
                                    <th className="font-semibold text-gray-700">Customer</th>
                                    <th className="font-semibold text-gray-700">Date</th>
                                    <th className="font-semibold text-gray-700">Amount</th>
                                    <th className="font-semibold text-gray-700">Type</th>
                                    <th className="font-semibold text-gray-700">Status</th>
                                    <th className="font-semibold text-gray-700">Update Status</th>
                                    <th className="font-semibold text-gray-700 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredOrders.map((order) => (
                                    <tr key={order._id} className="hover:bg-gray-50">
                                        <td className="font-medium">#{order.orderNumber}</td>
                                        <td>
                                            <div className="flex items-center gap-2">
                                                <div className="avatar placeholder">
                                                    <div className="bg-neutral text-neutral-content rounded-full w-8">
                                                        <span className="text-xs">{order.address?.fullName?.charAt(0)}</span>
                                                    </div>
                                                </div>
                                                <div>
                                                    <p className="font-medium">{order.address?.fullName}</p>
                                                    <p className="text-xs text-gray-500">{order.address?.phoneNumber}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="text-sm text-gray-500">
                                            {new Date(order.createdAt).toLocaleDateString()}
                                        </td>
                                        <td className="font-medium">₹{order.grandTotal}</td>
                                        <td>
                                            <span className={` `}>
                                                {order?.paymentMode}
                                            </span>
                                        </td>
                                        <td>
                                            <span className={statusBadge(order.orderStatus)}>
                                                {order.orderStatus}
                                            </span>
                                        </td>
                                        <td>
                                            {(['orderplaced', 'processing'].includes(order?.orderStatus)) ? <select
                                                value={order.orderStatus}
                                                onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                                className="select select-bordered select-xs w-full max-w-xs"
                                                disabled={updatingStatus}
                                            >
                                                {shortOptions.map(status => (
                                                    <option key={status} value={status}>
                                                        {status.charAt(0).toUpperCase() + status.slice(1)}
                                                    </option>
                                                ))}
                                            </select> : 'NA'}
                                        </td>
                                        <td className="text-right">
                                            <button
                                                onClick={() => openModal(order)}
                                                className="btn btn-xs btn-ghost"
                                            >
                                                View Details
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Order Details Modal */}
            {showModal && selectedOrder && (
                <div className="modal modal-open">
                    <div className="modal-box max-w-4xl max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="text-xl font-bold text-gray-800">
                                    Order #{selectedOrder.orderNumber}
                                </h3>
                                <p className="text-sm text-gray-500">
                                    Placed on {new Date(selectedOrder.createdAt).toLocaleString()}
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <span className={statusBadge(selectedOrder.orderStatus)}>
                                    {selectedOrder.orderStatus}
                                </span>
                                <span className={`badge ${selectedOrder.paymentStatus === 'paid' ? 'badge-success' : 'badge-warning'}`}>
                                    {selectedOrder.paymentStatus}
                                </span>
                            </div>
                        </div>

                        <div className="divider my-2"></div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <h4 className="font-semibold text-gray-700 mb-2">Customer Information</h4>
                                <div className="card bg-base-100 p-4 shadow-sm">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className="avatar placeholder">
                                            <div className="bg-neutral text-neutral-content rounded-full w-12">
                                                <span className="text-lg">{selectedOrder.address?.fullName?.charAt(0)}</span>
                                            </div>
                                        </div>
                                        <div>
                                            <p className="font-medium">{selectedOrder.address?.fullName}</p>
                                            <p className="text-sm text-gray-500">{selectedOrder.address?.phoneNumber}</p>
                                        </div>
                                    </div>
                                    <div className="space-y-1 text-sm">
                                        <p><span className="font-medium">Email:</span> {selectedOrder.userId?.email || 'N/A'}</p>
                                        <p><span className="font-medium">Payment:</span> {selectedOrder.paymentMode}</p>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h4 className="font-semibold text-gray-700 mb-2">Shipping Address</h4>
                                <div className="card bg-base-100 p-4 shadow-sm">
                                    <div className="space-y-1 text-sm">
                                        <p className="font-medium">{selectedOrder.address?.fullName}</p>
                                        <p>{selectedOrder.address?.houseNo}, {selectedOrder.address?.area}</p>
                                        <p>{selectedOrder.address?.city}, {selectedOrder.address?.state} - {selectedOrder.address?.pincode}</p>
                                        <p className="text-gray-500">Landmark: {selectedOrder.address?.landmark || 'N/A'}</p>
                                    </div>
                                </div>
                            </div>

                            {selectedOrder.deliveryBoyId && <div>
                                <h4 className="font-semibold text-gray-700 mb-2">Delivery Boy</h4>
                                <div className="card bg-base-100 p-4 shadow-sm">
                                    <div className="space-y-1 text-sm">
                                        <p className="font-medium">{selectedOrder.deliveryBoyId?.username}</p>
                                        <p>{selectedOrder.deliveryBoyId?.phoneNumber}</p>
                                    </div>
                                </div>
                            </div>}
                        </div>

                        <div className="divider my-2"></div>

                        <h4 className="font-semibold text-gray-700 mb-3">Order Items</h4>
                        <div className="space-y-3">
                            {selectedOrder.products.map((item, idx) => (
                                <div key={idx} className="flex items-center gap-4 p-3 bg-base-100 rounded-lg shadow-sm">
                                    <img
                                        src={`https://api.ohrange.co.in${item.productId?.productImages?.[0]}`}
                                        alt={item.productId?.productName}
                                        className="w-16 h-16 object-contain rounded-lg border"
                                        onError={(e) => {
                                            e.target.src = 'https://via.placeholder.com/80?text=No+Image';
                                        }}
                                    />
                                    <div className="flex-1">
                                        <p className="font-medium">{item.productId?.productName}</p>
                                        <p className="text-sm text-gray-500">SKU: {item.productId?.sku || 'N/A'}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-medium">₹{item.productId?.price}</p>
                                        <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                        <p className="text-sm font-medium">₹{(item.productId?.price * item.quantity).toFixed(2)}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="divider my-2"></div>

                        <h4 className="font-semibold text-gray-700 mb-3">Update Order Status</h4>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {statusOptions.map(status => (
                                <button
                                    key={status}
                                    onClick={() => setSelectedStatus(status)}
                                    className={`btn btn-sm capitalize ${selectedStatus === status ? 'btn-primary' : 'btn-outline'}`}
                                >
                                    {status}
                                </button>
                            ))}
                        </div>
                        <div className="divider my-2"></div>

                        <h4 className="font-semibold text-gray-700 mb-3">Order Summary</h4>
                        <div className="card bg-base-100 p-4 shadow-sm">
                            <div className="space-y-2 text-sm">
                                <div className="flex justify-between">
                                    <span>Subtotal:</span>
                                    <span className="font-medium">₹{selectedOrder.subtotal}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Delivery Charges:</span>
                                    <span className="font-medium">₹{selectedOrder.deliveryCharges}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Handling Fee:</span>
                                    <span className="font-medium">₹{selectedOrder.handlingFee}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span>Platform Fee:</span>
                                    <span className="font-medium">₹{selectedOrder.platformFee}</span>
                                </div>
                                <div className="divider"></div>
                                <div className="flex justify-between text-lg font-bold text-primary">
                                    <span>Grand Total:</span>
                                    <span>₹{selectedOrder.grandTotal}</span>
                                </div>
                            </div>
                        </div>

                        <div className="modal-action">
                            <button onClick={closeModal} className="btn btn-ghost">Close</button>
                            <button
                                onClick={handleModalStatusUpdate}
                                className="btn btn-primary"
                                disabled={!selectedStatus || selectedStatus === selectedOrder.orderStatus || updatingStatus}
                            >
                                {updatingStatus ? 'Updating...' : 'Update Status'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default Orders;