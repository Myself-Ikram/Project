import React, { useState } from "react";
import { hosturl } from "../constants/constant"; // Make sure this is correctly imported

const AddMoneyForm = ({ type = "credit", userId, onSubmit, onClose }) => {
  const [form, setForm] = useState({
    amount: "",
    reason: "",
    addAmountTo: "deposit", // Default to deposit
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent form refresh

    const { amount, reason, addAmountTo } = form;

    try {
      const token = localStorage.getItem("token");

      const res = await fetch(`${hosturl}/admin/wallet/transactions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          userId,
          type,
          amount: parseFloat(amount),
          addAmountTo,
          reason,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        alert("Transaction completed!");
        if (onSubmit) onSubmit(); // optional callback
        onClose();
      } else {
        alert(data.message || "Something went wrong.");
      }
    } catch (err) {
      console.error("Transaction error:", err);
      alert("Network error or server issue.");
    }
  };

  return (
    <div className="max-w-md w-full bg-white rounded-lg p-6">
      <h2 className="text-lg font-semibold mb-4 capitalize">
        {type === "debit" ? "Debit Money" : "Add Money"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Add To (Dropdown) */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            ADD TO
          </label>
          <select
            name="addAmountTo"
            value={form.addAmountTo}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="deposit">Deposit Balance</option>
            <option value="withdraw">Withdraw Balance</option>
          </select>
        </div>

        {/* Amount Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            AMOUNT
          </label>
          <input
            type="number"
            name="amount"
            placeholder="Enter Amount"
            value={form.amount}
            onChange={handleChange}
            required
            min="1"
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Reason Textarea */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            REASON
          </label>
          <textarea
            name="reason"
            placeholder="Enter reason or details"
            value={form.reason}
            onChange={handleChange}
            rows={3}
            className="w-full border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400"
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100"
          >
            Close
          </button>
          <button
            type="submit"
            className="px-5 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            {type === "debit" ? "Debit Amount" : "+ Add Amount"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddMoneyForm;
