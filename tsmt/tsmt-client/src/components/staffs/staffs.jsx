import React, { useState, useEffect } from 'react';
import { COLORS } from '../constants/constant';
import { axiosRequest } from '../../utlis/axiosConfig';

export default function StaffCrudPage() {
    const [staffs, setStaffs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [addEditModalOpen, setAddEditModalOpen] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [formData, setFormData] = useState({ name: '', number: '', email: '', password: '' });
    const [selectedId, setSelectedId] = useState(null);
    const [staffToDelete, setStaffToDelete] = useState(null);

    // Load staff on mount
    useEffect(() => {
        fetchStaffs();
    }, []);

    const fetchStaffs = async () => {
        try {
            const res = await axiosRequest({ url: '/client/staff', method: 'GET' });
            setStaffs(res || []);
        } catch (err) {
            console.error('Failed to fetch staff:', err);
        } finally {
            setLoading(false);
        }
    };

    const openAddModal = () => {
        setFormData({ name: '', phoneNumber: '', email: '', password: '' });
        setEditMode(false);
        setAddEditModalOpen(true);
    };

    const openEditModal = (staff) => {
        setFormData({ name: staff.name, phoneNumber: staff.phoneNumber, email: staff.email, password: '' });
        setSelectedId(staff._id);
        setEditMode(true);
        setAddEditModalOpen(true);
    };

    const openDeleteModal = (staff) => {
        setStaffToDelete(staff);
        setDeleteModalOpen(true);
    };

    const handleDelete = async () => {
        try {
            await axiosRequest({
                url: `/client/staff/delete/${staffToDelete._id}`,
                method: 'DELETE',
            });
            setStaffs((prev) => prev.filter((s) => s._id !== staffToDelete._id));
        } catch (err) {
            console.error('Delete error:', err);
        } finally {
            setDeleteModalOpen(false);
            setStaffToDelete(null);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editMode) {
                await axiosRequest({
                    url: `/client/staff/update/${selectedId}`,
                    method: 'PATCH',
                    data: {
                        name: formData.name,
                        phoneNumber: formData.phoneNumber,
                        email: formData.email,
                    },
                });
            } else {
                await axiosRequest({
                    url: '/client/staff/register',
                    method: 'POST',
                    data: formData,
                });
            }

            await fetchStaffs();
            setAddEditModalOpen(false);
        } catch (err) {
            console.error('Submit error:', err);
        }
    };

    return (
        <div className="p-6 max-w-6xl mx-auto bg-white dark:bg-white min-h-screen">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-800">Staff Management</h1>
                    <p className="text-gray-600 mt-1">
                        {staffs.length} {staffs.length === 1 ? 'member' : 'members'} in your team
                    </p>
                </div>
                <button
                    onClick={openAddModal}
                    className="btn gap-2 text-white shadow-lg bg-blue-600 dark:bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-700 border-none"
                    style={{ backgroundColor: COLORS.primary }}
                >
                    ➕ Add New Staff
                </button>
            </div>

            {/* Table */}
            <div className="bg-white dark:bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="table w-full bg-white dark:bg-white text-gray-800">
                        <thead className="bg-gray-50 dark:bg-gray-50 text-gray-800">
                            <tr>
                                <th>Name</th>
                                <th>Phone Number</th>
                                <th>Email</th>
                                <th className="text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {!loading && staffs.length > 0 ? (
                                staffs.map((staff) => (
                                    <tr key={staff._id} className="bg-white dark:bg-white text-gray-800">
                                        <td>{staff.name}</td>
                                        <td>{staff.phoneNumber}</td>
                                        <td>{staff.email}</td>
                                        <td className="text-right space-x-2">
                                            <button
                                                onClick={() => openEditModal(staff)}
                                                className="btn btn-sm btn-ghost text-blue-600 bg-white dark:bg-white"
                                            >
                                                Edit
                                            </button>
                                            <button
                                                onClick={() => openDeleteModal(staff)}
                                                className="btn btn-sm btn-ghost text-red-600 bg-white dark:bg-white"
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="text-center py-6 text-gray-400 bg-white dark:bg-white">
                                        {loading ? 'Loading staff...' : 'No staff found.'}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Add/Edit Modal */}
            {addEditModalOpen && (
                <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-white rounded-xl shadow-xl w-full max-w-md p-6">
                        <div className="flex justify-between mb-4">
                            <h3 className="text-lg font-bold text-gray-800">{editMode ? 'Edit Staff' : 'Add Staff'}</h3>
                            <button className="btn btn-sm btn-ghost bg-white dark:bg-white text-gray-800" onClick={() => setAddEditModalOpen(false)}>✕</button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <input
                                type="text"
                                placeholder="Full Name"
                                className="input input-bordered w-full bg-white dark:bg-white text-gray-800"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                            <input
                                type="tel"
                                placeholder="Phone Number"
                                className="input input-bordered w-full bg-white dark:bg-white text-gray-800"
                                value={formData.phoneNumber}
                                onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                                required
                            />
                            <input
                                type="email"
                                placeholder="Email"
                                className="input input-bordered w-full bg-white dark:bg-white text-gray-800"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                            />
                            {!editMode && (
                                <input
                                    type="password"
                                    placeholder="Password"
                                    className="input input-bordered w-full bg-white dark:bg-white text-gray-800"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    required
                                />
                            )}
                            <div className="flex justify-end gap-2">
                                <button type="button" className="btn bg-white dark:bg-white text-gray-800 border border-gray-300" onClick={() => setAddEditModalOpen(false)}>Cancel</button>
                                <button type="submit" className="btn text-white bg-blue-600 dark:bg-blue-600 hover:bg-blue-700 dark:hover:bg-blue-700 border-none" style={{ backgroundColor: COLORS.primary }}>
                                    {editMode ? 'Update' : 'Add'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Modal */}
            {deleteModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-white rounded-xl shadow-xl w-full max-w-md p-6">
                        <div className="flex justify-between mb-4">
                            <h3 className="text-lg font-bold text-gray-800">Delete Staff</h3>
                            <button className="btn btn-sm btn-ghost bg-white dark:bg-white text-gray-800" onClick={() => setDeleteModalOpen(false)}>✕</button>
                        </div>
                        <p className="text-gray-800">Are you sure you want to delete <strong>{staffToDelete?.name}</strong>?</p>
                        <div className="flex justify-end gap-2 mt-4">
                            <button className="btn bg-white dark:bg-white text-gray-800 border border-gray-300" onClick={() => setDeleteModalOpen(false)}>Cancel</button>
                            <button className="btn btn-error text-white bg-red-600 dark:bg-red-600 hover:bg-red-700 dark:hover:bg-red-700 border-none" onClick={handleDelete}>Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
