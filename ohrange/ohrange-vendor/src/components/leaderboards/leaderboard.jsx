import React, { useState, useEffect } from 'react';
import { hosturl } from '../constants/constant';
import { FaCrown, FaTrophy, FaMedal, FaUserAlt, FaPhoneAlt, FaRupeeSign, FaDownload } from 'react-icons/fa';
import * as XLSX from 'xlsx'; // Import the xlsx library

function LeaderBoard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [prizes, setPrizes] = useState([]);
  const [showPrizeModal, setShowPrizeModal] = useState(false);

  const token = localStorage.getItem('token')
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(`${hosturl}/get-all-users`);
        fetch(`${hosturl}/admin/leaderboard/prices`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}` // Attach token here
          }
        })
          .then((res) => res.json()).then(data => {
            console.log(data);

          })
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch leaderboard data');
        }

        if (data.success && data.users) {
          const sortedUsers = data.users
            .sort((a, b) => b.totalAmount - a.totalAmount)
            .slice(0, 20);
          setUsers(sortedUsers);
        }
      } catch (err) {
        console.error('Error fetching data:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);
  const fetchPrizes = async () => {
    try {
      const response = await fetch(`${hosturl}/admin/leaderboard/prices`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      setPrizes(data || []);
    } catch (err) {
      console.error("Failed to fetch prizes", err);
    }
  };

  const handleOpenPrizeModal = () => {
    fetchPrizes();
    setShowPrizeModal(true);
  };

  const handleClosePrizeModal = () => {
    setShowPrizeModal(false);
  };
  const updatePrizeAmount = async (priceNumber, newAmount) => {
    try {
      const response = await fetch(`${hosturl}/admin/leaderboard/prices/${priceNumber}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ priceAmount: newAmount }),
      });

      const data = await response.json();
      if (data.success) {
        setPrizes((prev) =>
          prev.map((p) =>
            p.priceNumber === priceNumber ? { ...p, priceAmount: newAmount } : p
          )
        );
      }
    } catch (err) {
      console.error("Failed to update prize", err);
    }
  };

  const formatWalletAmount = (amount) => {
    return parseFloat(amount).toFixed(1);
  };

  const getRankColor = (index) => {
    switch (index) {
      case 0: return 'from-yellow-400 to-yellow-500'; // Gold
      case 1: return 'from-gray-300 to-gray-400';     // Silver
      case 2: return 'from-amber-600 to-amber-700';   // Bronze
      default: return 'from-blue-50 to-white';        // Default
    }
  };

  const getRankIcon = (index) => {
    switch (index) {
      case 0: return <FaCrown className="text-yellow-400 text-xl" />;
      case 1: return <FaTrophy className="text-gray-300 text-xl" />;
      case 2: return <FaMedal className="text-amber-600 text-xl" />;
      default: return <span className="text-gray-500 font-medium">{index + 1}</span>;
    }
  };

  const handleDownload = () => {
    const dataToExport = users.map((user, index) => ({
      Rank: index + 1,
      Nickname: user.nickname || 'Anonymous',
      'Phone Number': user.phoneNumber || 'N/A',
      Winnings: formatWalletAmount(user.totalAmount),
    }));

    const worksheet = XLSX.utils.json_to_sheet(dataToExport);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Leaderboard');
    XLSX.writeFile(workbook, 'leaderboard.xlsx');
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-6 text-white">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <FaTrophy className="text-yellow-300 text-3xl mr-3" />
              <h2 className="text-1xl font-bold">Top Players Leaderboard</h2>
            </div>
            <div className="flex flex-wrap gap-2 items-center">
              <button
                onClick={handleDownload}
                className="flex items-center px-4 py-2 bg-white text-blue-600 rounded-lg shadow hover:bg-gray-100 transition duration-200"
              >
                <FaDownload className="mr-2" />
                Download as Excel
              </button>
              <button
                onClick={handleOpenPrizeModal}
                className="flex items-center px-4 py-2 bg-white text-purple-600 rounded-lg shadow hover:bg-gray-100 transition duration-200"
              >
                🎁 Show Prizes
              </button>
            </div>

          </div>
        </div>

        {/* Content */}
        <div className="p-4 md:p-6">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
              <p className="text-gray-600">Loading leaderboard data...</p>
            </div>
          ) : error ? (
            <div className="text-center py-12 text-red-500">
              <p className="text-lg font-medium">Error loading leaderboard</p>
              <p className="text-sm mt-2">{error}</p>
              <button
                onClick={() => window.location.reload()}
                className="mt-4 px-4 py-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition"
              >
                Try Again
              </button>
            </div>
          ) : users.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No players found</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Rank
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Player
                    </th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Contact
                    </th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Winnings
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {users.map((user, index) => (
                    <tr
                      key={user.userId}
                      className={`hover:bg-gray-50 transition ${index < 3 ? 'bg-gradient-to-r ' + getRankColor(index) : ''}`}
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center">
                            {getRankIcon(index)}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                            {user.profileImage ? (
                              <img className="h-10 w-10 rounded-full" src={user.profileImage} alt="" />
                            ) : (
                              <FaUserAlt className="text-blue-600" />
                            )}
                          </div>
                          <div className="ml-4">
                            <div className="text-sm font-medium text-gray-900">{user.nickname || 'Anonymous'}</div>
                            <div className="text-sm text-gray-500">ID: {user.userId}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center text-sm text-gray-700">
                          <FaPhoneAlt className="mr-2 text-gray-400" />
                          {user.phoneNumber || 'N/A'}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-green-100 text-green-800">
                          <FaRupeeSign className="mr-1" />
                          {formatWalletAmount(user.totalAmount)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
          <div className="flex justify-between items-center">
            <p className="text-sm text-gray-500">
              Showing top {users.length} players
            </p>
            <p className="text-sm text-gray-500">
              Updated: {new Date().toLocaleString()}
            </p>
          </div>
        </div>
      </div>
      <LeaderboardPrizesModal
        isOpen={showPrizeModal}
        onClose={() => setShowPrizeModal(false)}
        hosturl={hosturl}
        token={token}
      />

    </div>
  );
}

export default LeaderBoard;


const LeaderboardPrizesModal = ({ isOpen, onClose, hosturl, token }) => {
  const [prizes, setPrizes] = useState([]);
  const [inputValues, setInputValues] = useState({}); // For editable inputs
  const [message, setMessage] = useState({}); // { [priceNumber]: "some message" }

  useEffect(() => {
    if (isOpen) {
      fetchPrizes();
    }
  }, [isOpen]);

  const fetchPrizes = async () => {
  const token = localStorage.getItem('token')

    try {
      const response = await fetch(`${hosturl}/admin/leaderboard/prices`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();
      const fetchedPrizes = data || [];

      setPrizes(fetchedPrizes);

      // Initialize input values from fetched data
      const initialValues = {};
      fetchedPrizes.forEach((prize) => {
        initialValues[prize.priceNumber] = prize.priceAmount;
      });
      setInputValues(initialValues);
    } catch (err) {
      console.error('Failed to fetch prizes', err);
    }
  };

  const updatePrizeAmount = async (priceNumber) => {
    const newAmount = inputValues[priceNumber];

    try {
      const response = await fetch(`${hosturl}/admin/leaderboard/prices/${priceNumber}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ priceAmount: newAmount }),
      });

      const data = await response.json();

      if (response.status === 200) {
        setPrizes((prev) =>
          prev.map((p) =>
            p.priceNumber === priceNumber ? { ...p, priceAmount: newAmount } : p
          )
        );
        setMessage((prev) => ({
          ...prev,
          [priceNumber]: '✅ Prize updated successfully',
        }));
      } else {
        setMessage((prev) => ({
          ...prev,
          [priceNumber]: '❌ Failed to update prize',
        }));
      }
    } catch (err) {
      console.error('Failed to update prize', err);
      setMessage((prev) => ({
        ...prev,
        [priceNumber]: '❌ Server error while updating',
      }));
    }

    // Auto-clear message after 3 seconds
    setTimeout(() => {
      setMessage((prev) => {
        const updated = { ...prev };
        delete updated[priceNumber];
        return updated;
      });
    }, 3000);
  };


  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm">
      <div className="bg-white p-6 rounded-2xl shadow-2xl w-full max-w-lg border border-gray-200">
        <h2 className="text-2xl font-semibold text-center text-blue-700 mb-6">Leaderboard Prizes</h2>

        <div className="space-y-4 max-h-96 overflow-y-auto">
          {prizes.map((prize) => (
            <div
              key={prize._id}
              className="flex flex-col gap-1 p-2 border rounded-lg hover:shadow transition"
            >
              <div className="flex items-center justify-between">
                <label className="font-medium text-gray-700">
                  🏆 Prize #{prize.priceNumber}
                </label>

                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={inputValues[prize.priceNumber] || ''}
                    onChange={(e) =>
                      setInputValues({
                        ...inputValues,
                        [prize.priceNumber]: parseFloat(e.target.value),
                      })
                    }
                    className="border border-gray-300 px-3 py-1.5 rounded-md w-28 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    onClick={() => updatePrizeAmount(prize.priceNumber)}
                    className="bg-blue-600 hover:bg-blue-700 text-white text-sm px-3 py-1 rounded-md transition"
                  >
                    Save
                  </button>
                </div>
              </div>

              {message[prize.priceNumber] && (
                <p className="text-sm text-gray-600 ml-auto">{message[prize.priceNumber]}</p>
              )}
            </div>
          ))}

        </div>

        <div className="flex justify-end mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-700 bg-gray-200 hover:bg-gray-300 rounded-md transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};


