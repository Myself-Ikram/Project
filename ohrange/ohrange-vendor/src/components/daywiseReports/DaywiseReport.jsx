import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { hosturl } from '../constants/constant';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable'
import * as XLSX from 'xlsx'; // Import xlsx library
import { FiDownload, FiCalendar, FiUsers, FiUser, FiDollarSign, FiBarChart2, FiFileText } from 'react-icons/fi';
import { FaGamepad, FaPhone } from 'react-icons/fa';

// InfoBox component is no longer needed for the table display, but keeping it for reference if you still use it elsewhere
const InfoBox = ({ label, value, icon: Icon }) => (
  <div className="bg-white p-4 rounded-lg shadow-md flex items-center space-x-3">
    {Icon && <Icon className="text-blue-500 text-2xl" />}
    <div>
      <p className="text-xs font-medium text-gray-500 uppercase">{label}</p>
      <p className="text-lg font-semibold text-gray-900">{value}</p>
    </div>
  </div>
);

export default function DayWiseStats() {
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [reportData, setReportData] = useState(null);
  const [reportLoading, setReportLoading] = useState(false);
  const [userStatsData, setUserStatsData] = useState(null); // Changed from userStats to userStatsData (array)
  const [userStatsLoading, setUserStatsLoading] = useState(false);

  // Helper to download PDF (existing function)
  const downloadPDF = (filename, rows, title) => {
    if (!rows || rows.length === 0) {
      alert('No data to download.');
      return;
    }

    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text(title, 14, 22);

    const columns = Object.keys(rows[0]).map(key => ({
      header: key.charAt(0).toUpperCase() + key.slice(1).replace(/([A-Z])/g, ' $1'),
      dataKey: key
    }));

    autoTable(doc, {
      startY: 30,
      head: [columns.map(c => c.header)],
      body: rows.map(row => columns.map(c => row[c.dataKey])),
      styles: {
        fontSize: 10,
        cellPadding: 3,
        overflow: 'linebreak'
      },
      headStyles: {
        fillColor: [59, 130, 246],
        textColor: 255,
        fontStyle: 'bold'
      },
      alternateRowStyles: {
        fillColor: [241, 245, 249]
      },
      margin: { top: 20 },
      theme: 'grid'
    });

    doc.save(filename);
  };

  // Helper to download Excel
  const downloadExcel = (filename, data, sheetName = 'Sheet1') => {
    if (!data || data.length === 0) {
      alert('No data to download.');
      return;
    }

    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, sheetName);
    XLSX.writeFile(wb, filename);
  };


  const fetchPhoneNumbers = async (type) => {
    const token = localStorage.getItem('token');

    if (!startDate || !endDate) {
      alert('Please select both start and end dates');
      return;
    }

    const start = startDate.toISOString().split('T')[0];
    const end = endDate.toISOString().split('T')[0];

    let url = '';

    if (type === 'userPhone') {
      url = `${hosturl}/admin/userphonenumber?startDate=${start}&endDate=${end}`;
    } else if (type === 'playerPhone') {
      url = `${hosturl}/admin/playerPhonenumber?startDate=${start}&endDate=${end}`;
    }

    try {
      setLoading(true);
      setReportData(null);
      setUserStatsData(null); // Clear user stats data

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();

      const phoneNumbers = type === 'userPhone' ? data.userPhoneNumbers : data.playerPhoneNumbers;

      const rows = phoneNumbers?.map((phone, idx) =>
        typeof phone === 'string' ? { No: idx + 1, Phone: phone } : phone
      ) || [];

      downloadPDF(
        `${type === 'userPhone' ? 'user_phone_numbers' : 'player_phone_numbers'}.pdf`,
        rows,
        type === 'userPhone' ? 'User Phone Numbers' : 'Player Phone Numbers'
      );
    } catch (err) {
      console.error('Fetch error:', err);
      alert('Failed to fetch phone numbers. Please check your network or token.');
    } finally {
      setLoading(false);
    }
  };

  const fetchReport = async () => {
    const token = localStorage.getItem('token');

    if (!startDate || !endDate) {
      alert('Please select both start and end dates');
      return;
    }

    const start = startDate.toISOString().split('T')[0];
    const end = endDate.toISOString().split('T')[0];

    const url = `${hosturl}/admin/day-report?startDate=${start}&endDate=${end}`;

    try {
      setReportLoading(true);
      setReportData(null);
      setUserStatsData(null); // Clear user stats data

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      setReportData(data.dayWiseReport || []);
    } catch (err) {
      console.error('Fetch error:', err);
      alert('Failed to fetch report data. Please check your network or token.');
    } finally {
      setReportLoading(false);
    }
  };

  const formatLocalDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0'); // month is 0-based
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};


  // Function to fetch user statistics (now expects an array)
  const fetchUserStatistics = async () => {
    const token = localStorage.getItem('token');

    if (!startDate || !endDate) {
      alert('Please select both start and end dates');
      return;
    }

   const start = formatLocalDate(startDate);
const end = formatLocalDate(endDate);


    const url = `${hosturl}/user-stats?startDate=${start}&endDate=${end}`;

    try {
      setUserStatsLoading(true);
      setReportData(null); // Clear day report data
      setUserStatsData(null); // Clear previous user stats

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();
      // Assuming data.data is the array containing user statistics
setUserStatsData(Array.isArray(data) ? data : data.data || []);
    } catch (err) {
      console.error('Fetch error:', err);
      alert('Failed to fetch user statistics. Please check your network or token.');
    } finally {
      setUserStatsLoading(false);
    }
  };


  const totalSummary = reportData?.reduce(
    (acc, day) => {
      acc.totalDepositAmount += Number(day.totalDepositAmount || 0);
      acc.totalWithdrawAmount += Number(day.totalWithdrawAmount || 0);
      acc.totalProfitAmount += Number(day.totalProfitAmount || 0);
      acc.totalGamesCount += Number(day.totalGamesCount || 0);
      acc.totalUsersCount += Number(day.totalUsersCount || 0);
      return acc;
    },
    {
      totalDepositAmount: 0,
      totalWithdrawAmount: 0,
      totalProfitAmount: 0,
      totalGamesCount: 0,
      totalUsersCount: 0,
    }
  );

  return (
    <div className="p-4 max-w-5xl mx-auto bg-white rounded-xl shadow-md mt-5">
      <div className="mb-5">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Analytics Dashboard</h2>
      </div>

      {/* Date Selection Card */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg shadow-sm mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 flex items-center">
              <FiCalendar className="mr-2" /> Start Date
            </label>
            <DatePicker
              selected={startDate}
              onChange={date => setStartDate(date)}
              selectsStart
              startDate={startDate}
              endDate={endDate}
              className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholderText="Select start date"
              dateFormat="yyyy-MM-dd"
              isClearable
            />
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700 flex items-center">
              <FiCalendar className="mr-2" /> End Date
            </label>
            <DatePicker
              selected={endDate}
              onChange={date => setEndDate(date)}
              selectsEnd
              startDate={startDate}
              endDate={endDate}
              minDate={startDate}
              className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
              placeholderText="Select end date"
              dateFormat="yyyy-MM-dd"
              isClearable
            />
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap justify-center gap-4 mb-8">
        <button
          className="flex items-center px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 disabled:bg-indigo-300 transition-colors shadow hover:shadow-md"
          onClick={() => fetchPhoneNumbers('userPhone')}
          disabled={loading || reportLoading || userStatsLoading || !startDate || !endDate}
          title="Download user phone numbers PDF"
        >
          <FiDownload className="mr-2" />
          User Phone Numbers
        </button>
        <button
          className="flex items-center px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-green-300 transition-colors shadow hover:shadow-md"
          onClick={() => fetchPhoneNumbers('playerPhone')}
          disabled={loading || reportLoading || userStatsLoading || !startDate || !endDate}
          title="Download player phone numbers PDF"
        >
          <FiDownload className="mr-2" />
          Player Phone Numbers
        </button>
        <button
          className="flex items-center px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-300 transition-colors shadow hover:shadow-md"
          onClick={fetchReport}
          disabled={loading || reportLoading || userStatsLoading || !startDate || !endDate}
          title="Fetch day-wise report"
        >
          <FiBarChart2 className="mr-2" />
          Generate Report
        </button>
        <button
          className="flex items-center px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 disabled:bg-amber-300 transition-colors shadow hover:shadow-md"
          onClick={fetchUserStatistics}
          disabled={loading || reportLoading || userStatsLoading || !startDate || !endDate}
          title="Fetch user statistics"
        >
          <FiUsers className="mr-2" /> {/* Changed icon to FiUsers for user stats */}
          Users Statistics
        </button>
      </div>

      {/* Loading State */}
      {(loading || reportLoading || userStatsLoading) && (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      )}

      {/* User Statistics Table Display */}
      {userStatsData && userStatsData.length > 0 && (
        <div className="bg-white rounded-xl shadow overflow-hidden mb-8">
          <div className="px-6 py-4 bg-gradient-to-r from-amber-600 to-orange-600">
            <h3 className="text-lg font-semibold text-white">
              User Statistics 
              {/* ({startDate?.toISOString().split('T')[0]} to {endDate?.toISOString().split('T')[0]}) */}
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mobile</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Deposit Bal.</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Withdraw Bal.</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Bal.</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Deposit</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Withdraw</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Commission</th> {/* Added totalCommission header */}
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Games Played</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Games Won</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Games Lost</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Games Cancelled</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Referrals</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Ref Earnings</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Referred By</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Login</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {userStatsData.map((user, i) => (
                  <tr key={user._id} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50 hover:bg-gray-100'}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.nickname}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{user.phoneNumber}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-semibold">{user.depositbalance} RS</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 font-semibold">{user?.withdrawbalance?.toFixed(2) || 0} RS</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-blue-600">{user?.totalAmount?.toFixed(2) || 0} RS</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{user.totaldeposit} RS</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{user.totalwithdraw} RS</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{user.totalCommission?.toFixed(2) || 0} RS</td> {/* Added totalCommission data cell */}
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{user.totalGamesPlayed}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{user.totalWon}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{user.totalLost}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{user.totalCanceled}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{user.referrals || 0}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{`${user.totalRefEarnings || 0} RS`}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{user.referredBy || "NONE"}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {user.lastPlayedGame ? new Date(user.lastPlayedGame).toLocaleString() : 'N/A'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-3 bg-gray-50 text-right text-sm">
            <button
              onClick={() => downloadExcel('user_statistics.xlsx', userStatsData, 'User Stats')}
              className="text-emerald-600 hover:text-emerald-800 font-medium flex items-center justify-end w-full"
            >
              <FiFileText className="mr-2" /> {/* Changed icon to FiFileText for Excel */}
              Download User Statistics as Excel
            </button>
          </div>
        </div>
      )}


      {/* Report Data */}
      {reportData && reportData.length > 0 && (
        <div className="bg-white rounded-xl shadow overflow-hidden">
          <div className="px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600">
            <h3 className="text-lg font-semibold text-white">
              Report Summary ({startDate?.toISOString().split('T')[0]} to {endDate?.toISOString().split('T')[0]})
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      <FiCalendar className="mr-2" /> Date
                    </div>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      <FiDollarSign className="mr-2" /> Deposits
                    </div>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      <FiDollarSign className="mr-2" /> Withdrawals
                    </div>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      <FaGamepad className="mr-2" /> Games
                    </div>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      <FiDollarSign className="mr-2" /> Profit
                    </div>
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    <div className="flex items-center">
                      <FiUsers className="mr-2" /> Users
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {reportData.map((day, i) => (
                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50 hover:bg-gray-100'}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {day.date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 font-semibold">
                      {day.totalDepositAmount}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-red-600 font-semibold">
                      {day.totalWithdrawAmount}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {day.totalGamesCount}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-blue-600">
                      {Number(day.totalProfitAmount).toFixed(2)}
                    </td>

                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">
                      {day.totalUsersCount}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-3 bg-gray-50 text-right text-sm">
            <button
              onClick={() => downloadPDF('day_wise_report.pdf', reportData, 'Day-wise Report')}
              className="text-blue-600 hover:text-blue-800 font-medium flex items-center justify-end w-full"
            >
              <FiDownload className="mr-2" />
              Download Report as PDF
            </button>
          </div>
        </div>
      )}
      {totalSummary && reportData && reportData.length > 0 && <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5">
        <div className="bg-gray-100 p-4 rounded shadow">
          <p className="text-green-700 font-bold">Total Deposit:</p>
          <p className="text-sm text-gray-800">{totalSummary.totalDepositAmount.toFixed(2)}</p>
        </div>

        <div className="bg-gray-100 p-4 rounded shadow">
          <p className="text-red-700 font-bold">Total Withdraw:</p>
          <p className="text-sm text-gray-800">{totalSummary.totalWithdrawAmount.toFixed(2)}</p>
        </div>

        <div className="bg-gray-100 p-4 rounded shadow">
          <p className="font-bold text-gray-800">Total Games Count:</p>
          <p className="text-sm text-gray-800">{totalSummary.totalGamesCount}</p>
        </div>

        <div className="bg-gray-100 p-4 rounded shadow">
          <p className="text-blue-700 font-bold">Total Profit:</p>
          <p className="text-sm text-gray-800">{totalSummary.totalProfitAmount.toFixed(2)}</p>
        </div>

        <div className="bg-gray-100 p-4 rounded shadow">
          <p className="font-bold text-gray-800">Total User Count:</p>
          <p className="text-sm text-gray-800">{totalSummary.totalUsersCount}</p>
        </div>
      </div>
      }
      {reportData && reportData.length === 0 && !userStatsData && !loading && !reportLoading && !userStatsLoading && (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <div className="text-gray-400 mb-4">
            <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-700">No data found</h3>
          <p className="mt-1 text-sm text-gray-500">No report data available for the selected date range.</p>
        </div>
      )}
      {userStatsData && userStatsData.length === 0 && !reportData && !loading && !reportLoading && !userStatsLoading && (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <div className="text-gray-400 mb-4">
            <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-700">No user statistics found</h3>
          <p className="mt-1 text-sm text-gray-500">No user statistics available for the selected date range.</p>
        </div>
      )}
      {userStatsData === null && reportData === null && !loading && !reportLoading && !userStatsLoading && (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <div className="text-gray-400 mb-4">
            <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-700">Select dates and generate report or user statistics</h3>
          <p className="mt-1 text-sm text-gray-500">Choose a date range to view analytics or user-specific data.</p>
        </div>
      )}
    </div>
  );
}