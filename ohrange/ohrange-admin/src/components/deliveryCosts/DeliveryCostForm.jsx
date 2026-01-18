import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { hosturl } from '../constants/constant';
import { FiTruck, FiPackage, FiDollarSign, FiSettings, FiTool, FiSave } from 'react-icons/fi';
import { motion } from 'framer-motion';

const DeliveryCostForm = () => {
  const [costData, setCostData] = useState({
    standardDeliveryCost: 0,
    expressDeliveryCost: 0,
    under199Cost: 0,
    platformFee: 0,
    handlingFee: 0,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchCostData = async () => {
      try {
        const res = await axios.get(`${hosturl}/deliverycosts`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        setCostData(res.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching delivery cost:', error);
        setLoading(false);
      }
    };

    fetchCostData();
  }, [token]);

  const handleChange = (e) => {
    setCostData({ ...costData, [e.target.name]: parseFloat(e.target.value) || 0 });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await axios.put(`${hosturl}/deliverycosts/${costData._id || ''}`, costData, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      alert('Delivery cost updated successfully!');
    } catch (error) {
      console.error('Update failed:', error);
      alert('Failed to update delivery cost.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-4xl mx-auto p-8 bg-white rounded-xl shadow-lg mt-10"
    >
      <div className="flex items-center justify-center mb-8 space-x-4">
        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center">
          <FiTruck className="text-blue-500 text-2xl" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Delivery Cost Settings</h2>
          <p className="text-gray-500 mt-1">Update your delivery pricing strategy</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Row 1: Standard, Express, Under 199 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Standard Delivery */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center mb-2">
              <FiPackage className="text-blue-500 mr-2" />
              <label className="block text-sm font-medium text-gray-700">Standard Delivery</label>
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">₹</span>
              <input
                type="number"
                step="0.01"
                min="0"
                name="standardDeliveryCost"
                value={costData.standardDeliveryCost}
                onChange={handleChange}
                className="pl-8 w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 py-2 px-4 border"
                required
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">2–3 day delivery</p>
          </div>

          {/* Express Delivery */}
          <div className="bg-purple-50 p-4 rounded-lg">
            <div className="flex items-center mb-2">
              <FiTruck className="text-purple-500 mr-2" />
              <label className="block text-sm font-medium text-gray-700">Express Delivery</label>
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">₹</span>
              <input
                type="number"
                step="0.01"
                min="0"
                name="expressDeliveryCost"
                value={costData.expressDeliveryCost}
                onChange={handleChange}
                className="pl-8 w-full rounded-md border-gray-300 shadow-sm focus:border-purple-500 focus:ring-purple-500 py-2 px-4 border"
                required
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">Same/next day delivery</p>
          </div>

          {/* Under 199 Cost */}
          <div className="bg-amber-50 p-4 rounded-lg">
            <div className="flex items-center mb-2">
              <FiDollarSign className="text-amber-500 mr-2" />
              <label className="block text-sm font-medium text-gray-700">Small Order Fee</label>
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">₹</span>
              <input
                type="number"
                step="0.01"
                min="0"
                name="under199Cost"
                value={costData.under199Cost}
                onChange={handleChange}
                className="pl-8 w-full rounded-md border-gray-300 shadow-sm focus:border-amber-500 focus:ring-amber-500 py-2 px-4 border"
                required
              />
            </div>
            <p className="text-xs text-gray-500 mt-1">Fee for orders below ₹199</p>
          </div>
        </div>

        {/* Row 2: Platform Fee & Handling Fee */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Platform Fee */}
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center mb-2">
              <FiSettings className="text-green-500 mr-2" />
              <label className="block text-sm font-medium text-gray-700">Platform Fee</label>
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">₹</span>
              <input
                type="number"
                step="0.01"
                min="0"
                name="platformFee"
                value={costData.platformFee}
                onChange={handleChange}
                className="pl-8 w-full rounded-md border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 py-2 px-4 border"
              />
            </div>
          </div>

          {/* Handling Fee */}
          <div className="bg-pink-50 p-4 rounded-lg">
            <div className="flex items-center mb-2">
              <FiTool className="text-pink-500 mr-2" />
              <label className="block text-sm font-medium text-gray-700">Handling Fee</label>
            </div>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500">₹</span>
              <input
                type="number"
                step="0.01"
                min="0"
                name="handlingFee"
                value={costData.handlingFee}
                onChange={handleChange}
                className="pl-8 w-full rounded-md border-gray-300 shadow-sm focus:border-pink-500 focus:ring-pink-500 py-2 px-4 border"
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className={`w-full py-3 px-4 rounded-md shadow-sm text-white font-medium focus:outline-none focus:ring-2 focus:ring-offset-2 ${
            saving ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'
          }`}
          disabled={saving}
        >
          <div className="flex items-center justify-center">
            {saving ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Saving...
              </>
            ) : (
              <>
                <FiSave className="mr-2" />
                Update Delivery Costs
              </>
            )}
          </div>
        </motion.button>
      </form>
    </motion.div>
  );
};

export default DeliveryCostForm;
