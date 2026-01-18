import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { hosturl } from '../constants/constant';
import {
  FiUser, FiMail, FiPhone, FiFileText, FiMapPin,
  FiCheck, FiClock, FiCreditCard, FiImage, FiX
} from 'react-icons/fi';
import { FaStore, FaRegIdCard } from 'react-icons/fa';

const VendorsList = () => {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('pending');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedVendor, setSelectedVendor] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchVendors = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${hosturl}/vendor/auth/allvendors`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setVendors(response.data);
      } catch (error) {
        console.error('Error fetching vendors:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchVendors();
  }, [token]);

  const handleApprove = async (vendorId) => {
    try {
      await axios.patch(
        `${hosturl}/vendor/auth/approve/${vendorId}`,
        { isApproved: true },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setVendors(prev => prev.map(v => (v._id === vendorId ? { ...v, isApproved: true } : v)));
    } catch (error) {
      console.error('Error approving vendor:', error);
    }
  };

  const filteredVendors = vendors.filter(vendor => {
    const matchesFilter = filter === 'approved' ? vendor.isApproved : !vendor.isApproved;
    const matchesSearch = vendor.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          vendor.email.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const viewVendorDetails = (vendor) => {
    setSelectedVendor(vendor);
    setShowDetailsModal(true);
  };

const handleBlockToggle = async (vendorId, shouldBlock) => {
  try {
    await axios.patch(
      `${hosturl}/vendor/auth/${vendorId}`,
      { isBlocked: shouldBlock },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    setVendors(prev =>
      prev.map(v =>
        v._id === vendorId ? { ...v, isBlocked: shouldBlock } : v
      )
    );
  } catch (error) {
    console.error(`${shouldBlock ? 'Blocking' : 'Unblocking'} vendor failed:`, error);
  }
};


  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto">
      {/* Header & Filter */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl md:text-2xl font-bold text-gray-800 flex items-center gap-2">
            <FaStore className="text-primary" />
            Vendor Management
          </h1>
          <p className="text-gray-600 mt-1">
            {filter === 'approved' ? 'Approved Vendors' : 'Pending Approvals'}
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiUser className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search vendors..."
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

      {/* Vendor Table */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead className="bg-gray-50">
              <tr>
                <th>Vendor</th>
                <th>Contact</th>
                <th>GST</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredVendors.length > 0 ? (
                filteredVendors.map((vendor) => (
                  <tr key={vendor._id} className="hover:bg-gray-50">
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar placeholder">
                          <div className="bg-neutral text-neutral-content rounded-full w-10">
                            <span>{vendor.username.charAt(0).toUpperCase()}</span>
                          </div>
                        </div>
                        <div>
                          <div className="font-medium">{vendor.username}</div>
                          <div className="text-sm text-gray-500">{vendor.email}</div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="text-sm">
                        <p className="flex items-center gap-1"><FiPhone /> {vendor.phoneNumber || 'N/A'}</p>
                      </div>
                    </td>
                    <td>
                      <div className="text-sm">
                        <p className="flex items-center gap-1"><FiFileText /> {vendor.gstNumber || 'N/A'}</p>
                      </div>
                    </td>
                    <td>
                      <span className={`badge ${vendor.isApproved ? 'badge-success' : 'badge-warning'}`}>
                        {vendor.isApproved ? 'Approved' : 'Pending'}
                      </span>
                    </td>
                    <td>
                      <div className="flex gap-2">
                        <button 
                          onClick={() => viewVendorDetails(vendor)}
                          className="btn btn-sm btn-outline gap-1"
                        >
                          <FiImage />
                          Details
                        </button>
                        {!vendor.isApproved && (
                          <button 
                            onClick={() => handleApprove(vendor._id)}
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
                      <FaStore size={32} className="mx-auto" />
                    </div>
                    <h3 className="text-gray-700 font-medium">No vendors found</h3>
                    <p className="text-gray-500">Try adjusting your search or filter</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Beautiful Modal Overlay */}
      {showDetailsModal && selectedVendor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-sm bg-black/30">
          <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white z-10 p-6 border-b border-gray-200 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-3">
                  <div className="avatar placeholder">
                    <div className="bg-primary text-primary-content rounded-full w-12">
                      <span className="text-xl">{selectedVendor.username.charAt(0).toUpperCase()}</span>
                    </div>
                  </div>
                  <span>{selectedVendor.username}</span>
                </h2>
                <p className="text-gray-500 mt-1">{selectedVendor.email}</p>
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
                        {selectedVendor.phoneNumber || 'Not provided'}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">GST Number</p>
                      <p className="font-medium flex items-center gap-2">
                        <FiFileText />
                        {selectedVendor.gstNumber || 'Not provided'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Location Section */}
                <div className="card bg-gray-50 p-5 rounded-lg">
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-gray-700">
                    <FiMapPin />
                    Location
                  </h3>
                  <div className="space-y-3">
                    <div>
                      <p className="text-sm text-gray-500">Coordinates</p>
                      <p className="font-medium">
                        {selectedVendor.latitude}, {selectedVendor.longitude}
                      </p>
                    </div>
                    <a
                      href={`https://maps.google.com/?q=${selectedVendor.latitude},${selectedVendor.longitude}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-sm btn-outline w-full"
                    >
                      View on Map
                    </a>
                  </div>
                </div>

                {/* Bank Details Section */}
                {selectedVendor.bankDetails && (
                  <div className="card bg-gray-50 p-5 rounded-lg">
                    <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-gray-700">
                      <FiCreditCard />
                      Bank Details
                    </h3>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-gray-500">Account Number</p>
                        <p className="font-medium">{selectedVendor.bankDetails.accountNumber}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">IFSC Code</p>
                        <p className="font-medium">{selectedVendor.bankDetails.ifscCode}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Bank Name</p>
                        <p className="font-medium">{selectedVendor.bankDetails.bankName}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* PAN Card Section */}
                {selectedVendor.panCardImage && (
                  <div className="card bg-gray-50 p-5 rounded-lg">
                    <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-gray-700">
                      <FaRegIdCard />
                      PAN Card
                    </h3>
                    <div className="flex justify-center">
                      <img
                        src={`${hosturl}${selectedVendor.panCardImage}`}
                        alt="PAN Card"
                        className="max-w-full h-auto rounded-lg border border-gray-200 shadow-sm"
                      />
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

  {!selectedVendor.isApproved && (
    <button
      onClick={() => {
        handleApprove(selectedVendor._id);
        setShowDetailsModal(false);
      }}
      className="btn btn-success gap-2"
    >
      <FiCheck />
      Approve Vendor
    </button>
  )}

  <button
    onClick={() => {
      handleBlockToggle(selectedVendor._id, !selectedVendor.isBlocked);
      setShowDetailsModal(false);
    }}
    className={`btn ${selectedVendor.isBlocked ? 'btn-warning' : 'btn-error'} gap-2`}
  >
    <FiX />
    {selectedVendor.isBlocked ? 'Unblock Vendor' : 'Block Vendor'}
  </button>
</div>

          </div>
        </div>
      )}
    </div>
  );
};

export default VendorsList;