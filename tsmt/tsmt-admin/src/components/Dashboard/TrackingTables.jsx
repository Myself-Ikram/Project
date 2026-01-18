import React, { useState, useEffect } from "react";
import axios from "axios";
import { hosturl } from "../constants/constant";
import { useNavigate } from "react-router-dom";

const DashboardTables = () => {
  const [quotes, setQuotes] = useState([]);
  const navigate = useNavigate();

  const [payments] = useState([
    { client: "Motor Ltd", amount: "34,000", status: "Success", date: "24/09/2025" },
    { client: "Motor Ltd", amount: "45,000", status: "Pending", date: "24/09/2025" },
    { client: "Motor LTD", amount: "60,000", status: "Failed", date: "24/09/2025" },
  ]);

  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedQuote, setSelectedQuote] = useState(null);
  const [mode, setMode] = useState("full");
  const [partialTerms, setPartialTerms] = useState(1);
  const [paymentsInputs, setPaymentsInputs] = useState([{ amount: "" }]);

    const fetchQuotes = async () => {
      try {
        const token = localStorage.getItem("token");
        const { data } = await axios.get(`${hosturl}/project`, {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
        const pending = data.filter((p) => p.isApproved === false);
        setQuotes(pending);
      } catch (error) {
        console.error("Fetch error", error);
      }
    };
  useEffect(() => {

    fetchQuotes();
  }, []);

  const openModal = (quote) => {
    setSelectedQuote(quote);
    setMode("full");
    setPartialTerms(1);
    setPaymentsInputs([{ amount: "" }]);
    setModalIsOpen(true);
  };

  const closeModal = () => {
    setModalIsOpen(false);
  };

  const submitPricing = async () => {
    try {
      const token = localStorage.getItem("token");
      const paymentArray = paymentsInputs.map((p, idx) => ({
        term: idx + 1,
        amount: parseFloat(p.amount),
         date: p.date ? new Date(p.date) : new Date(),
        status: "paid",
      }));

      const payload = {
        mode,
        numberOfPayments: paymentArray.length,
        partialterms: mode === "partial" ? partialTerms : undefined,
        payment: paymentArray,
        isApproved: true,
      };

      await axios.patch(`${hosturl}/project/${selectedQuote._id}`, payload, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      closeModal();
      fetchQuotes();
    } catch (error) {
      console.error("Update failed:", error.response?.data || error.message);
    }
  };

  return (
    <div className="flex flex-wrap gap-4 p-4">
      {/* Quotes Pending */}
      <div className="rounded-lg shadow p-4 w-full md:w-[550px]" style={{ backgroundColor: "#FFF28F" }}>
        <h2 className="text-lg font-bold">Quotes pending</h2>
        <p className="text-sm text-gray-600 mb-3">Projects awaiting cost estimation</p>
        <div className="overflow-x-auto">
          <table className="table text-sm w-full">
            <thead>
              <tr>
                <th>ID</th>
                <th>Company Name</th>
                <th>Type</th>
                <th>Total</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {quotes.map((q) => (
                <tr key={q?._id}>
                  <td>{q.Id}</td>
             <td>
                {q.clientId ? (
                  <button
                    onClick={() =>
                      navigate('/client/detail', {
                        state: { client: q.clientId }, // 👈 pass the full client object
                      })
                    }
                    className="text-blue-600 hover:underline cursor-pointer"
                  >
                    {q.clientId.companyName || "Unknown"}
                  </button>
                ) : (
                  "Unknown"
                )}
              </td>

                  <td>{q.type}</td>
                  <td>{q.total}</td>
                  <td>
                    <button
                      className="btn btn-sm text-white rounded-full px-4 py-1 bg-blue-600 hover:bg-blue-700"
                      onClick={() => openModal(q)}
                    >
                      Set Price
                    </button>
                  </td>
                </tr>
              ))}
              {quotes.length === 0 && (
                <tr>
                  <td colSpan="5" className="text-center">No pending quotes</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Status */}
      <div className="rounded-lg shadow p-4 w-full md:w-[450px]" style={{ backgroundColor: "#E3FF90" }}>
        <h2 className="text-lg font-bold">Recent payment status</h2>
        <p className="text-sm text-gray-600 mb-3">Track payment success and failures</p>
        <div className="overflow-x-auto">
          <table className="table text-sm w-full">
            <thead>
              <tr>
                <th>Client</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {payments.map((p, i) => (
                <tr key={i}>
                  <td>{p.client}</td>
                  <td>{p.amount}</td>
                  <td>
                    <span
                      className={`inline-block text-center px-4 py-1 text-sm font-medium rounded-full w-24 ${
                        p.status === "Success"
                          ? "bg-green-500 text-white"
                          : p.status === "Pending"
                          ? "bg-yellow-500 text-white"
                          : "bg-red-500 text-white"
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td>{p.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Custom Modal Overlay */}
      {modalIsOpen && (
        <div className="fixed inset-0  bg-opacity-10 flex items-start justify-center z-50 overflow-y-auto">
          <div className="bg-white rounded-lg shadow-lg p-6 mt-20 w-full max-w-lg relative animate-fade-in">
            <h3 className="text-2xl font-semibold mb-4">
              Set Price for Project <span className="text-blue-600">{selectedQuote?.clientId.name}</span>
            </h3>

            {/* Mode Selection */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Mode:</label>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value)}
                className="w-full border rounded p-2"
              >
                <option value="full">Full</option>
                <option value="partial">Partial</option>
              </select>
            </div>

            {/* Partial Terms Input */}
            {mode === "partial" && (
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Number of payments:</label>
                <input
                  type="number"
                  min="1"
                  value={partialTerms}
                  onChange={(e) => {
                    const terms = parseInt(e.target.value, 10);
                    setPartialTerms(terms);
                    setPaymentsInputs(Array.from({ length: terms }, () => ({ amount: "" })));
                  }}
                  className="w-full border rounded p-2"
                />
              </div>
            )}

            {/* Payment Inputs */}
            <div className="mb-4">
          {mode === "full" ? (
            <div>
              <label className="block text-sm font-medium mb-1">Amount:</label>
              <input
                type="number"
                className="w-full border rounded p-2"
                value={paymentsInputs[0]?.amount || ""}
                onChange={(e) => setPaymentsInputs([{ amount: e.target.value }])}
              />
            </div>
          ) : paymentsInputs.map((input, idx) => (
            <div key={idx} className="mb-2">
              <label className="block text-sm font-medium mb-1">
                Payment {idx + 1} Amount:
              </label>
              <input
                type="number"
                className="w-full border rounded p-2"
                value={input.amount}
                onChange={(e) => {
                  const newArr = [...paymentsInputs];
                  newArr[idx].amount = e.target.value;
                  setPaymentsInputs(newArr);
                }}
              />

              <label className="block text-sm font-medium mb-1">
                Payment {idx + 1} Date:
              </label>
              <input
                type="date"
                className="w-full border rounded p-2"
                value={input.date || ""}
                onChange={(e) => {
                  const newArr = [...paymentsInputs];
                  newArr[idx].date = e.target.value;
                  setPaymentsInputs(newArr);
                }}
              />
            </div>
          ))}

            </div>

            {/* Buttons */}
            <div className="flex justify-end space-x-2">
              <button
                onClick={closeModal}
                className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded cursor-pointer"
              >
                Cancel
              </button>
              <button
                onClick={submitPricing}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded cursor-pointer"
              >
                Submit
              </button>
            </div>

            {/* Close Icon */}
            <button
              onClick={closeModal}
              className="absolute top-3 right-4 text-gray-600 hover:text-red-500 text-xl font-bold"
            >
              &times;
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardTables;
