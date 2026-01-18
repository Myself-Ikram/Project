import React, { useEffect, useState } from 'react';
import DashboardCards from './DashboardCards';
import PendingClientRequest from './PendingClientRequests';
import DashboardTables from './TrackingTables';
import {
  FaPlusCircle,
  FaCalculator,
  FaFileAlt, FaArrowRight, FaUserPlus, FaEye, FaMapMarkerAlt
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { axiosRequest } from '../../../utlis/axiosConfig';

const roles = ["manager", "auditor"];
const GroceryDashboard = () => {


  return (
    <div>
      <ActionCards />
      <DashboardCards />
      {/* <DashboardTables /> */}
    </div>

  );
};

export default GroceryDashboard;



const ActionCards = () => {
  const nav = useNavigate()
  const [states, setStates] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    password: "",
    role: "auditor",
    state: "",
    city: "",
  });
  const fetchStates = async () => {
    try {
      const data = await axiosRequest({ url: "/admin/states" });
      setStates(data);
    } catch (err) {
      console.log(err.message || "Failed to fetch states.");
    }
  };
  useEffect(() => {
    fetchStates()
  }, [])

  const handleOpenAdd = () => {
    setFormData({
      name: "",
      mobile: "",
      email: "",
      password: "",
      role: "auditor",
      state: "",
      city: "",
    });
    document.getElementById("staff_modal").showModal();
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {

      await axiosRequest({
        url: "/admin/staff",
        method: "POST",
        data: formData,
      });

      document.getElementById("staff_modal").close();
      fetchStaff();
    } catch (err) {
      console.log(err.message || "Failed to save staff.");
    }
  }
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-5">
      {/* Assign Projects */}
      <button className="border border-blue-400 bg-blue-50 text-blue-600 rounded-lg p-3 flex gap-3 shadow hover:shadow-md transition">
        <FaArrowRight size={28} className="text-blue-600" />
        <div onClick={() => {
          // nav('/projects')
        }} className="flex flex-col text-start">
          <span className="font-semibold text-base">Assign Projects</span>
          <span className="text-xs">Allocate to auditors</span>
        </div>
      </button>

      {/* Add Auditor */}
      <button className="border border-green-500 bg-green-50 text-green-600 rounded-lg p-3 flex gap-3 shadow hover:shadow-md transition" onClick={handleOpenAdd}>
        <FaUserPlus size={28} className="text-green-600" />
        <div className="flex flex-col text-start">
          <span className="font-semibold text-base">Add Auditor</span>
          <span className="text-xs">Register new auditors</span>
        </div>
      </button>

      {/* Review Audits */}
      <button className="border border-purple-500 bg-purple-50 text-purple-600 rounded-lg p-3 flex gap-3 shadow hover:shadow-md transition">
        <FaEye size={28} className="text-purple-600" />
        <div className="flex flex-col text-start">
          <span className="font-semibold text-base">Review Audits</span>
          <span className="text-xs">Approve submission</span>
        </div>
      </button>

      {/* Region View */}
      <button className="border border-orange-500 bg-orange-50 text-orange-600 rounded-lg p-3 flex gap-3 shadow hover:shadow-md transition">
        <FaMapMarkerAlt size={28} className="text-orange-600" />
        <div className="flex flex-col text-start">
          <span className="font-semibold text-base">Region View</span>
          <span className="text-xs">Location Wise Progress</span>
        </div>
      </button>
      <dialog id="staff_modal" className="modal">
        <div className="modal-box w-11/12 max-w-2xl">
          <h3 className="font-bold text-lg mb-4">
            {"Add Staff"}
          </h3>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <select
              className="select select-bordered w-full"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              required
              disabled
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
