import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { hosturl } from '../constants/constant';
import {
  FiEdit, FiTrash2, FiPlus, FiX, FiCheck, FiPercent
} from 'react-icons/fi';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const initialFormState = {
  code: '',
  discountValue: '',
  minOrderValue: '',
  maxDiscount: '',
  startDate: '',
  endDate: '',
  status: true,
  type: 'shop',
};

const CouponManager = () => {
  const [form, setForm] = useState(initialFormState);
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formVisible, setFormVisible] = useState(false);
  const [editId, setEditId] = useState(null);
  const [filterType, setFilterType] = useState('all');
  const [allCoupons, setAllCoupons] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    fetchCoupons();
  }, []);

  useEffect(() => {
    // Filter coupons locally whenever filterType or allCoupons changes
    if (filterType === 'all') {
      setCoupons(allCoupons);
    } else {
      setCoupons(allCoupons.filter(c => c.type === filterType));
    }
  }, [filterType, allCoupons]);;


  const fetchCoupons = async () => {
    try {
      const res = await axios.get(`${hosturl}/coupons`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setAllCoupons(res.data);
      setCoupons(res.data); // default all
    } catch (err) {
      toast.error('Failed to load coupons');
      console.error(err);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const resetForm = () => {
    setForm(initialFormState);
    setEditId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      ...form,
      code: form.code.trim().toUpperCase(),
      discountValue: Number(form.discountValue),
      minOrderValue: form.minOrderValue ? Number(form.minOrderValue) : 0,
      maxDiscount: form.maxDiscount ? Number(form.maxDiscount) : null,
      discountType: 'percentage', // Hardcoded since only percentage is used
    };

    try {
      if (editId) {
        await axios.put(`${hosturl}/coupons/${editId}`, payload, {
          headers: { Authorization: `Bearer ${token}` },
        });
        toast.success('Coupon updated successfully!');
      } else {
        await axios.post(`${hosturl}/coupons`, payload, {
          headers: { Authorization: `Bearer ${token}` },
        });
        toast.success('Coupon created successfully!');
      }
      fetchCoupons();
      resetForm();
      setFormVisible(false);
    } catch (err) {
      const errorMsg = err?.response?.data?.error || 'Error saving coupon';
      toast.error(errorMsg);
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this coupon?')) return;
    try {
      await axios.delete(`${hosturl}/coupons/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success('Coupon deleted successfully!');
      fetchCoupons();
    } catch (err) {
      toast.error('Failed to delete coupon');
      console.error(err);
    }
  };

  const handleEdit = (c) => {
    setFormVisible(true);
    setEditId(c._id);
    setForm({
      code: c.code,
      discountValue: c.discountValue,
      minOrderValue: c.minOrderValue,
      maxDiscount: c.maxDiscount || '',
      startDate: c.startDate.slice(0, 10),
      endDate: c.endDate.slice(0, 10),
      status: c.status,
      type: c.type,
    });
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6">
      <ToastContainer position="top-right" autoClose={3000} />

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Coupon Management</h1>
          <p className="text-gray-600">Create and manage discount coupons</p>
        </div>
        <button
          className="btn btn-primary gap-2"
          onClick={() => {
            setFormVisible((v) => !v);
            resetForm();
          }}
        >
          {formVisible ? (
            <>
              <FiX size={18} />
              Close Form
            </>
          ) : (
            <>
              <FiPlus size={18} />
              New Coupon
            </>
          )}
        </button>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-2 mb-4">
        <button onClick={() => setFilterType('all')} className={`btn ${filterType === 'all' ? 'btn-primary' : 'btn-outline'}`}>All</button>
        <button onClick={() => setFilterType('wallet')} className={`btn ${filterType === 'wallet' ? 'btn-primary' : 'btn-outline'}`}>Wallet</button>
        <button onClick={() => setFilterType('shop')} className={`btn ${filterType === 'shop' ? 'btn-primary' : 'btn-outline'}`}>Shop</button>
      </div>

      {/* Coupon Form */}
      {formVisible && (
        <div className="bg-white rounded-xl shadow-md p-6 mb-8 border border-gray-100">
          <h2 className="text-xl font-semibold mb-4">{editId ? 'Edit Coupon' : 'Create New Coupon'}</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Coupon Code *</label>
                <input
                  type="text"
                  name="code"
                  value={form.code}
                  onChange={handleChange}
                  required
                  className="input input-bordered w-full uppercase"
                  placeholder="SUMMER20"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Coupon Type *</label>
                <select
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  className="select select-bordered w-full"
                  required
                >
                  <option value="shop">Shop</option>
                  <option value="wallet">Wallet</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Discount (%) *</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                    <FiPercent className="text-gray-400" />
                  </span>
                  <input
                    type="number"
                    name="discountValue"
                    value={form.discountValue}
                    onChange={handleChange}
                    required
                    className="input input-bordered w-full"
                    min="0"
                    max="100"
                    placeholder="e.g. 20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Minimum Order Value</label>
                <input
                  type="number"
                  name="minOrderValue"
                  value={form.minOrderValue}
                  onChange={handleChange}
                  className="input input-bordered w-full"
                  min="0"
                />
              </div>

              {form.discountValue && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Max Discount (₹)</label>
                  <input
                    type="number"
                    name="maxDiscount"
                    value={form.maxDiscount}
                    onChange={handleChange}
                    className="input input-bordered w-full"
                    min="0"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Start Date *</label>
                <input
                  type="date"
                  name="startDate"
                  value={form.startDate}
                  onChange={handleChange}
                  required
                  className="input input-bordered w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">End Date *</label>
                <input
                  type="date"
                  name="endDate"
                  value={form.endDate}
                  onChange={handleChange}
                  required
                  className="input input-bordered w-full"
                />
              </div>

              <div className="flex items-center space-x-3 pt-6">
                <input
                  type="checkbox"
                  name="status"
                  checked={form.status}
                  onChange={handleChange}
                  className="toggle toggle-primary"
                  id="statusToggle"
                />
                <label htmlFor="statusToggle" className="text-sm font-medium text-gray-700">
                  Active Coupon
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <button type="button" onClick={() => { setFormVisible(false); resetForm(); }} className="btn btn-outline" disabled={loading}>
                Cancel
              </button>
              <button type="submit" className={`btn btn-primary gap-2 ${loading ? 'loading' : ''}`} disabled={loading}>
                {loading ? 'Processing...' : editId ? (<><FiCheck /> Update</>) : (<><FiPlus /> Create</>)}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Coupon Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead className="bg-gray-50">
              <tr>
                <th>Code</th>
                <th>Type</th>
                <th>Discount</th>
                <th>Min Order</th>
                <th>Validity</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {coupons.length > 0 ? coupons.map((c) => (
                <tr key={c._id}>
                  <td><span className="font-semibold">{c.code}</span></td>
                  <td><span className="badge badge-info">{c.type}</span></td>
                  <td>
                    <span className="flex items-center gap-1">
                      {c.discountValue}<FiPercent /> {c.maxDiscount ? `(max ₹${c.maxDiscount})` : ''}
                    </span>
                  </td>
                  <td>{c.minOrderValue > 0 ? `₹${c.minOrderValue}` : 'None'}</td>
                  <td className="text-sm">
                    {formatDate(c.startDate)} - {formatDate(c.endDate)}
                  </td>
                  <td>
                    <span className={`badge ${c.status ? 'badge-success' : 'badge-error'}`}>
                      {c.status ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <div className="flex justify-end gap-2">
                      <button className="btn btn-sm btn-outline" onClick={() => handleEdit(c)}>
                        <FiEdit size={14} /> Edit
                      </button>
                      <button className="btn btn-sm btn-error" onClick={() => handleDelete(c._id)}>
                        <FiTrash2 size={14} /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={7} className="text-center py-8 text-gray-500">
                    <FiPercent size={32} className="mx-auto mb-2" />
                    No coupons found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CouponManager;
