import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";
import { hosturl } from "../constants/constant";
import { Link } from "react-router-dom";

const AdvancedSearch = () => {
  const [searchType, setSearchType] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [bankDetails, setBankDetails] = useState({ accountNumber: "", ifsc: "" });
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const token = localStorage.getItem("token");

  const handleSearch = async () => {
    setLoading(true);
    setError("");
    setResults([]);

    try {
      let query = "";

      if (searchType === "upiId") {
        query = `upiId=${encodeURIComponent(searchValue)}`;
      } else if (searchType === "bank") {
        query = `accountNumber=${encodeURIComponent(
          bankDetails.accountNumber
        )}&ifsc=${encodeURIComponent(bankDetails.ifsc)}`;
      }

      const response = await fetch(`${hosturl}/api/withdraw?${query}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.message || "Something went wrong");

      setResults(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 mx-5 mt-5 bg-white rounded-xl shadow-md space-y-6">
      <h2 className="text-lg font-semibold text-gray-700">Advanced Search</h2>

      <div className="space-y-4 w-80">
        <div>
          <label className="block text-sm text-gray-600 mb-1">Select Search Type</label>
          <select
            value={searchType}
            onChange={(e) => {
              setSearchType(e.target.value);
              setSearchValue("");
              setBankDetails({ accountNumber: "", ifsc: "" });
              setResults([]);
              setError("");
            }}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-200"
          >
            <option value="">-- Select --</option>
            <option value="upiId">UPI ID</option>
            <option value="bank">Bank Details</option>
          </select>
        </div>

        {searchType === "upiId" && (
          <div>
            <label className="block text-sm text-gray-600 mb-1">Enter UPI ID</label>
            <input
              type="text"
              placeholder="Enter UPI ID"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-200"
            />
          </div>
        )}

        {searchType === "bank" && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Account Number</label>
              <input
                type="text"
                placeholder="Enter Account Number"
                value={bankDetails.accountNumber}
                onChange={(e) =>
                  setBankDetails({ ...bankDetails, accountNumber: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">IFSC Code</label>
              <input
                type="text"
                placeholder="Enter IFSC Code"
                value={bankDetails.ifsc}
                onChange={(e) =>
                  setBankDetails({ ...bankDetails, ifsc: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-200"
              />
            </div>
          </div>
        )}

        <button
          onClick={handleSearch}
          disabled={
            (searchType === "upiId" && !searchValue) ||
            (searchType === "bank" &&
              (!bankDetails.accountNumber || !bankDetails.ifsc))
          }
          className={`w-full py-2 mt-2 rounded-md font-semibold text-white flex items-center justify-center gap-2 ${(searchType === "upiId" && !searchValue) ||
            (searchType === "bank" &&
              (!bankDetails.accountNumber || !bankDetails.ifsc))
            ? "bg-indigo-300 cursor-not-allowed"
            : "bg-indigo-500 hover:bg-indigo-600"
            }`}
        >
          <FiSearch className="w-5 h-5" />
          Search
        </button>
      </div>

      {/* Results */}
      <div>
        {loading && <p className="text-blue-500">Loading...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {!loading && results.length > 0 && (
          <div className="overflow-x-auto mt-4">
            <p className="mb-2 text-sm text-gray-700">
              Withdrawals for {searchType === "upiId" ? `UPI id "${searchValue}"` : "entered Bank Details"}
            </p>
            <table className="min-w-full text-sm table-auto border border-gray-200">
              <thead>
                <tr className="bg-gray-100 text-left text-gray-700">
                  <th className="px-4 py-2">User ID</th>
                  <th className="px-4 py-2">Cashfree ID</th>
                  <th className="px-4 py-2">Type</th>
                  <th className="px-4 py-2">Amount</th>
                  <th className="px-4 py-2">Time</th>
                </tr>
              </thead>
              <tbody>
                {results.map((item, index) => (
                  <tr key={index} className="bg-red-100 text-gray-800">
                    <td className="px-4 py-2">
                      <Link
                        to={`/user/${item.userId?._id}`}
                        className="text-indigo-600 font-medium hover:underline"
                      >
                        {item.userId?.nickname || "User"}
                      </Link>

                    </td>
                    <td className="px-4 py-2">{item.cashfreeId || "debit"}</td>
                    <td className="px-4 py-2 capitalize">{item.type || "Withdraw"}</td>
                    <td className="px-4 py-2 font-semibold text-red-700">− ₹{item.amount}</td>
                    <td className="px-4 py-2">{new Date(item.withdrawnAt).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdvancedSearch;
