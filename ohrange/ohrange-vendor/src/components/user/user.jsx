import React, { useState, useEffect } from "react";
import UserDetails from "./Details";
import DepositsWithdrawals from "./Deposits&Withdrawl";
import GamesComponent from "./Games";
import GameTransactionsComponent from "./Transaction";
import { hosturl } from "../constants/constant";
import { useParams } from "react-router-dom";


const User = () => {
    const { id } = useParams();
    console.log("id", id)
    const [activeTab, setActiveTab] = useState("Details");
    const [nickname, setNickname] = useState("Loading...");

    useEffect(() => {
        const token = localStorage.getItem("token");

        fetch(`${hosturl}/user-stats/${id}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}` // Attach token here
            }
        })
            .then((res) => res.json())
            .then((data) => {
                if (data.success) {
                    setNickname(data.data.nickname);
                } else {
                    setNickname("Unknown");
                }
                console.log("nickname", data.data.nickname);
            })
            .catch(() => {
                setNickname("Error fetching data");
            });
    }, [id]);


    return (
        <div className="p-6 space-y-6 bg-gray-50 min-h-screen font-sans">
            {/* Header with fetched nickname */}
            <h2 className="text-2xl font-semibold text-gray-800">
                User:{" "}
                <span className="font-bold text-blue-600">{nickname}</span> Info /{" "}
                <span className="text-blue-500">Account</span>
            </h2>

            {/* Tab navigation */}
            <div className="flex gap-3 flex-wrap border-b border-gray-200 pb-3">
                <button
                    onClick={() => setActiveTab("Details")}
                    className={`flex items-center gap-2 text-sm px-4 py-2 rounded-md font-medium transition-colors duration-200
                        ${activeTab === "Details" ? "bg-blue-600 text-white shadow-md" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}
                >
                    ℹ️ Details
                </button>
                <button
                    onClick={() => setActiveTab("Deposits & Withdrawals")}
                    className={`flex items-center gap-2 text-sm px-4 py-2 rounded-md font-medium transition-colors duration-200
                        ${activeTab === "Deposits & Withdrawals" ? "bg-blue-600 text-white shadow-md" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}
                >
                    💰 Deposits & Withdrawals
                </button>
                <button
                    onClick={() => setActiveTab("Games")}
                    className={`flex items-center gap-2 text-sm px-4 py-2 rounded-md font-medium transition-colors duration-200
                        ${activeTab === "Games" ? "bg-blue-600 text-white shadow-md" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}
                >
                    🎮 Games
                </button>
                <button
                    onClick={() => setActiveTab("Game Transactions")}
                    className={`flex items-center gap-2 text-sm px-4 py-2 rounded-md font-medium transition-colors duration-200
                        ${activeTab === "Game Transactions" ? "bg-blue-600 text-white shadow-md" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}
                >
                    📄 Game Transactions
                </button>
                <button
                    onClick={() => setActiveTab("Referrals")}
                    className={`flex items-center gap-2 text-sm px-4 py-2 rounded-md font-medium transition-colors duration-200
                        ${activeTab === "Referrals" ? "bg-blue-600 text-white shadow-md" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}
                >
                    🔗 Referrals
                </button>
            </div>

            {/* Tab content */}
            {activeTab === "Details" && <UserDetails />}
            {activeTab === "Deposits & Withdrawals" && <DepositsWithdrawals />}
            {activeTab === "Games" && <GamesComponent />}
            {activeTab === "Game Transactions" && <GameTransactionsComponent />}
            {activeTab === "Referrals" && <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 500 }}>Coming Soon!</div>} {/* Placeholder for Referrals component */}
        </div>
    );
};

export default User;