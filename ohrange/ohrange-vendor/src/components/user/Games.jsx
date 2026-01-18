import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { hosturl } from '../constants/constant';

const GamesComponent = () => {
    const { id } = useParams();
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchGames = async () => {
            try {
                const token = localStorage.getItem('token');
                const response = await axios.get(`${hosturl}/Specific-user-games/${id}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                if (response.data.success) {
                    const transformedData = response.data.data.map((item) => ({
                        gameId: item.gameId,
                        roomCode: item.roomCode,
                        player1Name: item.player1Id?.nickname,
                        player1Amount: Number(item.player1Id?.totalAmount).toFixed(2),
                        player2Name: item.player2Id?.nickname,
                        player2Amount: Number(item.player2Id?.totalAmount).toFixed(2),
                        betAmount: item.amount,
                        gameDate: new Date(item.date).toLocaleString(),
                        hostResult: item.player1Status === "cancel" ? "CANCEL" : "",
                        cancelReason: item.player1Status === "cancel" ? "Match Cancelled" : "",
                        playerResult: item.winnerId ? `${item.winnerId.nickname} WON` : "Cancel",
                        adminResult: "(AUTO)",
                        screenshot: item.screenshot
                    }));
                    setGames(transformedData);
                }
            } catch (error) {
                console.error("Error fetching game data:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchGames();
    }, [id]);

    if (loading) {
        return <div className="p-4 text-center text-gray-600">Loading games...</div>;
    }

    return (
        <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">User's Games</h3>
            <div className="overflow-x-auto border border-gray-200 rounded-lg shadow-sm">
                <table className="min-w-full text-sm">
                    <thead className="bg-gray-100">
                        <tr className="text-left text-gray-600 uppercase tracking-wider">
                            <th className="py-3 px-4 font-semibold">GAME ID</th>
                            <th className="py-3 px-4 font-semibold">ROOM CODE</th>
                            <th className="py-3 px-4 font-semibold">PLAYERS</th>
                            <th className="py-3 px-4 font-semibold">PLAYER RESULT</th>
                            <th className="py-3 px-4 font-semibold">ADMIN RESULT</th>
                        </tr>
                    </thead>
                    <tbody>
                        {games.map((game, index) => (
                            <tr
                                key={index}
                                className={`border-t border-gray-200 ${game.playerResult && game.playerResult.includes("WON") ? "bg-green-50/50 hover:bg-green-100" : "hover:bg-gray-50"}`}
                            >
                                <td className="py-3 px-4">
                                    <div className="font-bold text-blue-600">{game.gameId}</div>
                                    <div className="text-gray-500 text-xs">{game.gameDate}</div>
                                </td>
                                <td className="py-3 px-4">{game.roomCode}</td>
                                <td className="py-3 px-4">
                                    <div className="text-blue-600 font-semibold">{game.player1Name} <span className="text-gray-500">{game.player1Amount}</span> <span className="bg-gray-900 p-1 text-white rounded text-xs">Vs</span> {game.player2Name} <span className="text-gray-500">{game.player2Amount}</span></div>
                                    <div className="text-gray-700">Amount: <span className="font-bold">₹ {game.betAmount}</span></div>
                                </td>
                                {/* <td className="py-3 px-4">
                                    {game.hostResult === "CANCEL" ? (
                                        <>
                                            <div className="font-semibold text-red-600">{game.hostResult}</div>
                                            <div className="text-gray-500 text-xs">{game.cancelReason}</div>
                                        </>
                                    ) : (
                                        game.hostResult
                                    )}
                                </td> */}
                                <td className="py-3 px-4">
                                    {game.playerResult && game.playerResult.includes("WON") ? (
                                        <div className="flex items-center text-green-600 font-semibold">
                                            <span className="text-lg mr-1">✅</span> {game.playerResult}
                                        </div>
                                    ) : (
                                        game.playerResult
                                    )}
                                    {game.screenshot && (
                                        <button className="mt-1 px-3 py-1 bg-blue-500 text-white rounded-md text-xs hover:bg-blue-600">
                                            SCREENSHOT
                                        </button>
                                    )}
                                </td>
                                <td className="py-3 px-4">
                                    {game.adminResult && (
                                        <div className="flex items-center text-green-600 font-semibold">
                                            <span className="text-lg mr-1">✅</span> {game.adminResult}
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default GamesComponent;
