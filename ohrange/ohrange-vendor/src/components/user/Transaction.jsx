import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { hosturl } from '../constants/constant';

const GameTransactionsComponent = () => {
    const { id } = useParams();
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTransactions = async () => {
            try {
                const token = localStorage.getItem("token");
                const response = await axios.get(`${hosturl}/user-games-history/${id}`, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (response.data.success) {
                    const transformed = response.data.data.map((txn, index) => ({
                        id: index + 1,
                        gameRoomId: `${txn.gameId} - ${txn.roomCode}`,
                        type: txn.type === "debit" ? "debit" : txn.type === "credit" ? "credit" : "neutral",
                        result: txn.result.toUpperCase(),
                        amount: `₹ ${txn.amount}`,
                        time: new Date(txn.date).toLocaleString(),
                    }));

                    setData(transformed);
                }
            } catch (err) {
                console.error("Failed to fetch game transactions", err);
            } finally {
                setLoading(false);
            }
        };

        fetchTransactions();
    }, [id]);

    if (loading) return <div className="p-6 text-gray-600 text-center">Loading...</div>;

    return (
        <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">User Game Transactions</h3>
            <div className="overflow-x-auto border border-gray-200 rounded-lg shadow-sm">
                <table className="min-w-full text-sm">
                    <thead className="bg-gray-100">
                        <tr className="text-left text-gray-600 uppercase tracking-wider">
                            <th className="py-3 px-4 font-semibold">ID</th>
                            <th className="py-3 px-4 font-semibold">GAME ID - ROOM ID</th>
                            <th className="py-3 px-4 font-semibold">TYPE</th>
                            <th className="py-3 px-4 font-semibold">RESULT</th>
                            <th className="py-3 px-4 font-semibold">AMOUNT</th>
                            <th className="py-3 px-4 font-semibold">TIME</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((transaction, index) => (
                            <tr
                                key={index}
                                className={`border-t border-gray-200 ${transaction.type === "credit"
                                    ? "bg-green-50/50 hover:bg-green-100"
                                    : transaction.type === "debit"
                                        ? "bg-red-50/50 hover:bg-red-100"
                                        : "hover:bg-gray-50"
                                    }`}
                            >
                                <td className="py-3 px-4">{transaction.id}</td>
                                <td className="py-3 px-4">{transaction.gameRoomId}</td>
                                <td className="py-3 px-4 capitalize">{transaction.type}</td>
                                <td className="py-3 px-4">{transaction.result}</td>
                                <td
                                    className={`py-3 px-4 font-bold ${transaction.type === "credit"
                                        ? "text-green-600"
                                        : transaction.type === "debit"
                                            ? "text-red-600"
                                            : "text-gray-700"
                                        }`}
                                >
                                    {transaction.amount}
                                </td>
                                <td className="py-3 px-4">{transaction.time}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default GameTransactionsComponent;
