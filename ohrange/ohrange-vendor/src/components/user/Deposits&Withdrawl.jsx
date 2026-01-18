import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { hosturl } from "../constants/constant";

const DepositsWithdrawals = () => {
    const { id } = useParams();
    const [data, setData] = useState([]);

    useEffect(() => {
        const fetchTransactions = async () => {
            try {
                const token = localStorage.getItem("token");

                const response = await axios.get(
                    `${hosturl}/user/withdraw-deposit-transactions/${id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                if (response.data.success) {
                    const transformed = response.data.transactions.map((txn, index) => ({
                        id: index + 1,
                        cashfreeId: "-", // Add if available in actual API
                        type: txn.type === "deposit" ? "Deposit" : "Withdraw",
                        amount: txn.amount,
                        time: new Date(txn.date).toLocaleString("en-IN", {
                            dateStyle: "medium",
                            timeStyle: "short",
                        }),
                    }));

                    setData(transformed);
                }
            } catch (error) {
                console.error("Error fetching transactions:", error);
            }
        };

        fetchTransactions();
    }, [id]);

    return (
        <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
                Deposits & Withdrawals
            </h3>
            <div className="overflow-x-auto border border-gray-200 rounded-lg shadow-sm">
                <table className="min-w-full text-sm">
                    <thead className="bg-gray-100">
                        <tr className="text-left text-gray-600 uppercase tracking-wider">
                            <th className="py-3 px-4 font-semibold">S.No</th>
                            <th className="py-3 px-4 font-semibold">CASHFREE ID</th>
                            <th className="py-3 px-4 font-semibold">TYPE</th>
                            <th className="py-3 px-4 font-semibold">AMOUNT</th>
                            <th className="py-3 px-4 font-semibold">TIME</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((row, index) => (
                            <tr
                                key={index}
                                className={`border-t border-gray-200 ${row.type === "Deposit"
                                    ? "bg-green-50/50 hover:bg-green-100"
                                    : "bg-red-50/50 hover:bg-red-100"
                                    }`}
                            >
                                <td className="py-3 px-4">{row.id}</td>
                                <td className="py-3 px-4">{row.cashfreeId}</td>
                                <td className="py-3 px-4">{row.type}</td>
                                <td
                                    className={`py-3 px-4 font-bold ${row.type === "Deposit"
                                        ? "text-green-600"
                                        : "text-red-600"
                                        }`}
                                >
                                    ₹{row.amount}
                                </td>
                                <td className="py-3 px-4">{row.time}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DepositsWithdrawals;
