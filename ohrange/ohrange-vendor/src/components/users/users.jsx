import React, { useEffect, useState } from 'react';
import axios from 'axios';
import * as XLSX from 'xlsx';
import { hosturl } from '../constants/constant';
import { Link } from 'react-router-dom';

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [userAnalysis, setUserAnalysis] = useState("recent");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 10;

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${hosturl}/user-stats/user/get-all-users`, {
          headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` }
        });

        if (response.data.success) {
          const formattedUsers = response.data.data.map(user => ({
            userId: user._id,
            phoneNumber: user.phoneNumber || 'N/A',
            nickname: user.nickname || 'Unknown',
            depositAmount: parseFloat(user.depositBalance) || 0,
            withdrawAmount: parseFloat(user.withdrawBalance) || 0,
            totalAmount: parseFloat(user.totalAmount) || 0,
            createdAt: new Date(user.createdAt),
            lastLogin: new Date(user.lastPlayedGame),
            totalDeposits: parseFloat(user.totalDeposit) || 0,
            totalWithdraws: parseFloat(user.totalWithdraw) || 0,
            isBlocked: user.isBlocked || false,
          }));
          setUsers(formattedUsers);
        }
      } catch (err) {
        setError('Failed to fetch data. Please try again later.');
        console.error('Error fetching users:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const filterUsers = () => {
    let filtered = [...users];

    switch (userAnalysis) {
      case 'topBalance':
        filtered.sort((a, b) => b.totalAmount - a.totalAmount);
        break;
      case 'topDepositors':
        filtered.sort((a, b) => b.totalDeposits - a.totalDeposits);
        break;
      case 'recent':
        filtered.sort((a, b) => b.createdAt - a.createdAt);
        break;
      case 'newUserDeposits':
        filtered = filtered
          .filter(u => u.depositAmount > 0)
          .sort((a, b) => b.createdAt - a.createdAt);
        break;
      case 'markedUsers':
        filtered = filtered.filter(u => u.isBlocked === true);
        break;
      case 'referralJoining':
        // Placeholder logic (no referral data available)
        break;
      default:
        break;
    }

    if (searchQuery) {
      filtered = filtered.filter(user =>
        user.phoneNumber.includes(searchQuery) ||
        user.nickname.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.totalAmount.toString().includes(searchQuery)
      );
    }

    return filtered;
  };

  // Get current users for pagination
  const filteredUsers = filterUsers();
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  const formatAmount = (amount) => `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const formatDate = (date) => {
  if (!date) return 'N/A'; // Or return an empty string, or placeholder
  const d = new Date(date);
  if (isNaN(d)) return 'Invalid date';
  return d.toLocaleDateString('en-IN');
};

  const getAmountClass = (amount, type) => {
    if (amount === 0) return 'text-gray-400';

    switch (type) {
      case 'deposit':
        return 'text-blue-600 font-medium';
      case 'withdraw':
        return 'text-green-600 font-medium';
      case 'total':
        return amount > 0 ? 'text-purple-600 font-bold' : 'text-red-600 font-bold';
      default:
        return '';
    }
  };

  const downloadExcel = () => {
    if (filteredUsers.length === 0) {
      alert('No users found for the selected filter.');
      return;
    }

    const filename = `${userAnalysis || 'all'}_users_${new Date().toISOString().slice(0, 10)}.xlsx`;

    const exportData = filteredUsers.map(user => ({
      Nickname: user.nickname,
      Phone: user.phoneNumber,
      Deposit: user.depositAmount,
      Withdraw: user.withdrawAmount,
      Balance: user.totalAmount,
      'Total Deposits': user.totalDeposits,
      'Total Withdraws': user.totalWithdraws,
      'Created At': formatDate(user.createdAt),
      'Last Login': formatDate(user.lastLogin),
      Status: user.isBlocked ? 'Blocked' : 'Active'
    }));

    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Users');
    XLSX.writeFile(wb, filename);
  };

  const toggleUserStatus = async (userId, currentStatus) => {
    try {
      const response = await axios.patch(
        `${hosturl}/users/${userId}/status`,
        { isBlocked: !currentStatus },
        { headers: { 'Authorization': `Bearer ${localStorage.getItem('token')}` } }
      );

      if (response.data.success) {
        setUsers(users.map(user =>
          user.userId === userId ? { ...user, isBlocked: !currentStatus } : user
        ));
      }
    } catch (err) {
      console.error('Error updating user status:', err);
      alert('Failed to update user status');
    }
  };

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto bg-base-100 rounded-xl shadow-sm">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <h1 className="text-2xl font-bold text-gray-800">User Management</h1>
        <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="Search users..."
              className="input input-bordered w-full pl-10"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
            />
            <svg
              className="absolute left-3 top-3 h-5 w-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          <button
            className="btn btn-primary"
            onClick={downloadExcel}
            disabled={filteredUsers.length === 0}
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Export
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {[
          ['recent', 'Recent Users', 'clock'],
          ['topBalance', 'Top Balance', 'currency-rupee'],
          ['topDepositors', 'Top Depositors', 'arrow-down-circle'],
          ['newUserDeposits', 'New Deposits', 'sparkles'],
          ['markedUsers', 'Blocked Users', 'lock']
        ].map(([key, label, icon]) => (
          <button
            key={key}
            className={`btn btn-sm ${userAnalysis === key ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => {
              setUserAnalysis(key);
              setCurrentPage(1);
            }}
          >
            {icon && (
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                {icon === 'clock' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />}
                {icon === 'currency-rupee' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 8h6m-5 0a3 3 0 110 6H9l3 3m-3-6h6m6 1a9 9 0 11-18 0 9 9 0 0118 0z" />}
                {icon === 'arrow-down-circle' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13l-3 3m0 0l-3-3m3 3V8m0 13a9 9 0 110-18 9 9 0 010 18z" />}
                {icon === 'sparkles' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />}
                {icon === 'lock' && <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />}
              </svg>
            )}
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
        </div>
      ) : error ? (
        <div className="alert alert-error shadow-lg">
          <div>
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{error}</span>
          </div>
        </div>
      ) : filteredUsers.length === 0 ? (
        <div className="alert alert-info shadow-lg">
          <div>
            <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current flex-shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>No users found matching your criteria</span>
          </div>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto bg-base-100 rounded-lg shadow">
            <table className="table w-full">
              <thead>
                <tr className="bg-base-200">
                  <th className="pl-6">User</th>
                  <th>Phone</th>
                  <th className="text-right">Balance</th>
                  <th className="text-right">Deposits</th>
                  <th className="text-right">Withdraws</th>
                  <th>Joined</th>
                  <th>Last Active</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {currentUsers.map(user => (
                  <tr key={user.userId} className="hover:bg-base-100">
                    <td className="pl-6">
                      <Link
                        to={`/user/${user.userId}`}
                        className="font-medium text-primary hover:underline flex items-center"
                      >

                        {user.nickname}
                      </Link>
                    </td>
                    <td>{user.phoneNumber}</td>
                    <td className={`text-right ${getAmountClass(user.totalAmount, 'total')}`}>
                      {formatAmount(user.totalAmount)}
                    </td>
                    <td className={`text-right ${getAmountClass(user.totalDeposits, 'deposit')}`}>
                      {formatAmount(user.totalDeposits)}
                    </td>
                    <td className={`text-right ${getAmountClass(user.totalWithdraws, 'withdraw')}`}>
                      {formatAmount(user.totalWithdraws)}
                    </td>
                    <td>
                      <div className="text-sm text-gray-500">{formatDate(user.createdAt)}</div>
                    </td>
                   <td>
                      <div className="text-sm text-gray-500">{formatDate(user.lastLogin)}</div>
                    </td>

                    <td>
                      <span className={`badge ${user.isBlocked ? 'badge-error' : 'badge-success'} badge-sm`}>
                        {user.isBlocked ? 'Blocked' : 'Active'}
                      </span>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center mt-6">
              <div className="btn-group">
                <button
                  className="btn btn-sm"
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                >
                  «
                </button>
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  return (
                    <button
                      key={pageNum}
                      className={`btn btn-sm ${currentPage === pageNum ? 'btn-active' : ''}`}
                      onClick={() => setCurrentPage(pageNum)}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                <button
                  className="btn btn-sm"
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                >
                  »
                </button>
              </div>
            </div>
          )}

          <div className="text-sm text-gray-500 mt-2">
            Showing {indexOfFirstUser + 1}-{Math.min(indexOfLastUser, filteredUsers.length)} of {filteredUsers.length} users
          </div>
        </>
      )}
    </div>
  );
}

export default Users;