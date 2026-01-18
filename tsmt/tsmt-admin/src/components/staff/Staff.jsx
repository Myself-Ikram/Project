import React, { useState, useEffect } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { axiosRequest } from "../../../utlis/axiosConfig";

const roles = ["manager", "auditor"];

const StaffTable = () => {
  const [staffList, setStaffList] = useState([]);
  const [states, setStates] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    password: "",
    role: "",
    state: "",
    city: "",
  });
  const [editingIndex, setEditingIndex] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchStaff();
    fetchStates();
  }, []);

  const fetchStaff = async () => {
    try {
      const data = await axiosRequest({ url: "/admin/staff" });
      setStaffList(data);
    } catch (err) {
      console.error("Failed to fetch staff", err);
    }
  };

  const fetchStates = async () => {
    setLoading(true);
    try {
      const data = await axiosRequest({ url: "/admin/states" });
      setStates(data);
    } catch (err) {
      setError(err.message || "Failed to fetch states.");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAdd = () => {
    setFormData({
      name: "",
      mobile: "",
      email: "",
      password: "",
      role: "",
      state: "",
      city: "",
    });
    setEditingIndex(null);
    document.getElementById("staff_modal").showModal();
  };

  const handleEdit = (index) => {
    const staff = staffList[index];
    setFormData({ ...staff, state: staff.state?._id || "" });
    setEditingIndex(staff._id);
    document.getElementById("staff_modal").showModal();
  };

  const handleDelete = async (id) => {
    try {
      await axiosRequest({ url: `/admin/staff/${id}`, method: "DELETE" });
      fetchStaff();
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingIndex) {
        await axiosRequest({
          url: `/admin/staff/${editingIndex}`,
          method: "PUT",
          data: formData,
        });
      } else {
        await axiosRequest({
          url: "/admin/staff",
          method: "POST",
          data: formData,
        });
      }
      document.getElementById("staff_modal").close();
      fetchStaff();
    } catch (err) {
      setError(err.message || "Failed to save staff.");
    }
  };

  const filteredList = staffList.filter((s) =>
    [s.name, s.mobile, s.email].some((field) =>
      field.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Staff</h2>

      <div className="flex flex-wrap items-center gap-3 mb-4">
        <input
          type="text"
          placeholder="Search by Name, Mobile, Email"
          className="input input-bordered w-64"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select className="select select-bordered w-32">
          <option disabled selected>Role</option>
          {roles.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>

        <select className="select select-bordered w-32">
          <option disabled selected>State</option>
          {states.map((s) => (
            <option key={s._id}>{s.name}</option>
          ))}
        </select>

        <select className="select select-bordered w-32">
          <option disabled selected>City</option>
          {[...(states.find((s) => s._id === formData.state)?.cities || [])].map(
            (c, i) => (
              <option key={i}>{c.name}</option>
            )
          )}
        </select>

        <div className="ml-auto">
          <button className="btn btn-primary" onClick={handleOpenAdd}>
            Add Staff
          </button>
        </div>
      </div>

      <div className="overflow-x-auto shadow rounded-lg mt-8">
        <table className="table w-full table-zebra">
          <thead className="bg-base-200">
            <tr>
              <th>Name</th>
              <th>Mobile Number</th>
              <th>Email Id</th>
              <th>Role</th>
              <th>State</th>
              <th>City</th>
              <th>Operations</th>
            </tr>
          </thead>
          <tbody>
            {filteredList.length === 0 ? (
              <tr>
                <td colSpan={7} className="text-center italic text-gray-400">
                  No matching staff found.
                </td>
              </tr>
            ) : (
              filteredList.map((staff, index) => (
                <tr key={staff._id}>
                  <td>{staff.name}</td>
                  <td>{staff.mobile}</td>
                  <td>{staff.email}</td>
                  <td>{staff.role}</td>
                  <td>{staff.state?.name || "-"}</td>
                  <td>{staff.city}</td>
                  <td>
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleEdit(index)}
                        className="flex items-center text-blue-600 hover:underline gap-1 cursor-pointer"
                      >
                        <FiEdit2 className="text-lg" /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(staff._id)}
                        className="flex items-center text-red-600 hover:underline gap-1 cursor-pointer"
                      >
                        <FiTrash2 className="text-lg" /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <dialog id="staff_modal" className="modal">
        <div className="modal-box w-11/12 max-w-2xl">
          <h3 className="font-bold text-lg mb-4">
            {editingIndex ? "Edit Staff" : "Add Staff"}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <select
              className="select select-bordered w-full"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              required
            >
              <option disabled value="">Select Role</option>
              {roles.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>

            <input
              type="text"
              placeholder="Name"
              className="input input-bordered w-full"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            <input
              type="tel"
              placeholder="Mobile Number"
              className="input input-bordered w-full"
              value={formData.mobile}
              onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
              required
            />

            <input
              type="email"
              placeholder="Email ID"
              className="input input-bordered w-full"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />

            <input
              type="password"
              placeholder="Password"
              className="input input-bordered w-full"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required={!editingIndex}
            />

            <select
              className="select select-bordered w-full"
              value={formData.state}
              onChange={(e) => setFormData({ ...formData, state: e.target.value })}
              required
            >
              <option disabled value="">Select State</option>
              {states.map((s) => (
                <option key={s._id} value={s._id}>{s.name}</option>
              ))}
            </select>

            <select
              className="select select-bordered w-full"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              required
            >
              <option disabled value="">Select City</option>
              {(states.find((s) => s._id === formData.state)?.cities || []).map((c, i) => (
                <option key={i} value={c.name}>{c.name}</option>
              ))}
            </select>

            <div className="col-span-1 sm:col-span-2 flex justify-end gap-2 mt-2">
              <button type="submit" className="btn btn-primary">Save</button>
              <button type="button" className="btn" onClick={() => document.getElementById("staff_modal").close()}>Cancel</button>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
};

export default StaffTable;
