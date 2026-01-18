import React, { useState, useEffect } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { axiosRequest } from "../../../utlis/axiosConfig";

const AdminTable = () => {
    const [adminList, setAdminList] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        role: "", // role is still needed in state to handle updates
    });
    const [editingAdminId, setEditingAdminId] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null);

    // Function to fetch all admins from the API
    const fetchAdmins = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await axiosRequest({ url: "/admin/creation" });
            setAdminList(response);
        } catch (err) {
            console.error("Error fetching admins:", err);
            setError(err.message || "Failed to fetch admin data.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchAdmins();
    }, []);

    const handleOpenAdd = () => {
        setFormData({
            name: "",
            email: "",
            password: "",
            role: "",
        });
        setEditingAdminId(null);
        document.getElementById("admin_modal").showModal();
    };

    const handleEdit = (adminId) => {
        const adminToEdit = adminList.find(admin => admin._id === adminId);
        if (adminToEdit) {
            setFormData(adminToEdit);
            setEditingAdminId(adminId);
            document.getElementById("admin_modal").showModal();
        }
    };

    const handleDelete = async (adminId) => {
        try {
            await axiosRequest({ url: `/admin/creation/${adminId}`, method: "DELETE" });
            fetchAdmins();
        } catch (err) {
            console.error("Error deleting admin:", err);
            setError(err.message || "Failed to delete admin.");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        try {
            let apiData;
            if (editingAdminId) {
                apiData = {
                    name: formData.name,
                    email: formData.email,
                };
                // Only send a new password if the field is not empty
                if (formData.password) {
                    apiData.password = formData.password;
                }
                await axiosRequest({ url: `/admin/creation/${editingAdminId}`, method: "PUT", data: apiData });
            } else {
                // Default the role to 'admin' when adding a new user
                apiData = {
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                    role: "admin",
                };
                await axiosRequest({ url: "/admin/register", method: "POST", data: apiData });
            }
            document.getElementById("admin_modal").close();
            fetchAdmins();
        } catch (err) {
            console.error("Error saving admin:", err);
            setError(err.message || "Failed to save admin data.");
        } finally {
            setIsLoading(false);
        }
    };

    const filteredList = adminList.filter((s) =>
        [s.name, s.email].some((field) =>
            field.toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    return (
        <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Admins</h2>
            <div className="flex flex-wrap items-center gap-3 mb-4">
                <input
                    type="text"
                    placeholder="Search by Name or Email"
                    className="input input-bordered w-64"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
                <div className="ml-auto">
                    <button className="btn btn-primary" onClick={handleOpenAdd}>
                        Add Admin
                    </button>
                </div>
            </div>
            {error && <div className="text-red-500 text-center mb-4">{error}</div>}
            {isLoading ? (
                <div className="flex justify-center items-center mt-8">
                    <span className="loading loading-spinner loading-lg"></span>
                </div>
            ) : (
                <div className="overflow-x-auto shadow rounded-lg mt-8">
                    <table className="table w-full table-zebra">
                        <thead className="bg-base-200">
                            <tr>
                                <th>Name</th>
                                <th>Email Id</th>
                                <th>Role</th>
                                <th>Operations</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredList.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="text-center italic text-gray-400">
                                        No matching admins found.
                                    </td>
                                </tr>
                            ) : (
                                filteredList.map((admin) => (
                                    <tr key={admin._id}>
                                        <td>{admin.name}</td>
                                        <td>{admin.email}</td>
                                        <td>{admin.role}</td>
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <button
                                                    onClick={() => handleEdit(admin._id)}
                                                    className="flex items-center text-blue-600 hover:underline gap-1 cursor-pointer"
                                                >
                                                    <FiEdit2 className="text-lg" />
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(admin._id)}
                                                    className="flex items-center text-red-600 hover:underline gap-1 cursor-pointer"
                                                >
                                                    <FiTrash2 className="text-lg" />
                                                    Delete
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
            <dialog id="admin_modal" className="modal">
                <div className="modal-box w-11/12 max-w-2xl">
                    <h3 className="font-bold text-lg mb-4">
                        {editingAdminId ? "Edit Admin" : "Add Admin"}
                    </h3>
                    <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <input
                            type="text"
                            placeholder="Name"
                            className="input input-bordered w-full"
                            value={formData.name}
                            onChange={(e) =>
                                setFormData({ ...formData, name: e.target.value })
                            }
                            required
                        />
                        <input
                            type="email"
                            placeholder="Email ID"
                            className="input input-bordered w-full"
                            value={formData.email}
                            onChange={(e) =>
                                setFormData({ ...formData, email: e.target.value })
                            }
                            required
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            className="input input-bordered w-full"
                            value={formData.password}
                            onChange={(e) =>
                                setFormData({ ...formData, password: e.target.value })
                            }
                            required={!editingAdminId}
                        />
                        <div className="col-span-1 sm:col-span-2 flex justify-end gap-2 mt-2">
                            <button type="submit" className="btn btn-primary">
                                Save
                            </button>
                            <button
                                type="button"
                                className="btn"
                                onClick={() => document.getElementById("admin_modal").close()}
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                </div>
            </dialog>
        </div>
    );
};
export default AdminTable;
