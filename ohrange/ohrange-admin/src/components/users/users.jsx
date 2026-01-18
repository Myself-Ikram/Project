import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FiUser, FiPhone, FiDollarSign, FiCalendar, FiMapPin, FiPlus } from 'react-icons/fi';
import { FaWallet } from 'react-icons/fa';
import { hosturl } from '../constants/constant';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const token = localStorage.getItem('token');
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${hosturl}/user/auth/allusers`,{
        headers: {
          'Content-Type': 'application',
          'Authorization': `Bearer ${token}`
        }
      });
      setUsers(response.data.users);
    } catch (err) {
      setError('Failed to fetch users');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(user =>
    user.phoneNumber.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="text-center">
          <span className="loading loading-spinner loading-lg text-primary"></span>
          <p className="mt-4 text-gray-600">Loading users...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-error max-w-md mx-auto mt-8">
        <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>{error}</span>
        <button className="btn btn-sm btn-ghost" onClick={fetchUsers}>Retry</button>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl md:text-2xl font-bold text-gray-800 flex items-center gap-2">
            <FiUser className="text-primary" />
            User Management
          </h1>
          <p className="text-gray-600 mt-1">
            {users.length} registered users
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <FiPhone className="text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Search by phone..."
              className="input input-bordered pl-10 w-full"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="font-semibold text-gray-700">User</th>
                <th className="font-semibold text-gray-700">Wallet</th>
                <th className="font-semibold text-gray-700">Registration</th>
                {/* <th className="font-semibold text-gray-700">Addresses</th> */}
                {/* <th className="font-semibold text-gray-700">Actions</th> */}
              </tr>
            </thead>
            <tbody>
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user._id} className="hover:bg-gray-50">
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="avatar placeholder">
                          <div className="bg-neutral text-neutral-content rounded-full w-10">
                            <span>{user.phoneNumber.slice(-2)}</span>
                          </div>
                        </div>
                        <div>
                          <div className="font-medium">{user.phoneNumber}</div>
                          {/* <div className="text-xs text-gray-500">ID: {user._id.slice(-6)}</div> */}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <FaWallet className="text-green-500" />
                        <span className="font-medium">₹{user.walletBalance}</span>
                      </div>
                    </td>
                    <td>
                      <div className="flex items-center gap-2">
                        <FiCalendar className="text-blue-500" />
                        <span className="text-sm">{formatDate(user.registrationDate)}</span>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="text-center py-8">
                    <div className="text-gray-400 mb-2">
                      <FiUser size={32} className="mx-auto" />
                    </div>
                    <h3 className="text-gray-700 font-medium">No users found</h3>
                    <p className="text-gray-500">Try adjusting your search</p>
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

export default UserManagement;