import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { hosturl } from '../constants/constant';
import {
    TrophyIcon,
    UserIcon,
    XCircleIcon,
    TableCellsIcon,
    ArrowPathIcon,
    CheckCircleIcon
} from '@heroicons/react/24/solid';

const AdminGames = () => {
    const [games, setGames] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchRoomCode, setSearchRoomCode] = useState('');
    const [searchGameId, setSearchGameId] = useState('');
    const [activeTab, setActiveTab] = useState('pending');
    const [selectedImage, setSelectedImage] = useState(null);
    const token = localStorage.getItem('token');

    useEffect(() => {

        fetchGames();
    }, []);

    const fetchGames = async () => {
        try {
            const res = await axios.get(`${hosturl}/admin/games-clear`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setGames(res.data.games || []);
        } catch (err) {
            setError('Failed to fetch games.');
        } finally {
            setLoading(false);
        }
    };
    const updateGameStatus = async (gameId, winnerId, isHostWin, isCancelled = false) => {
        const gameToUpdate = games.find(game => game.gameId === gameId);
        if (!gameToUpdate) {
            alert('Game not found!');
            return;
        }

        try {
            const updatedGame = {
                status: isCancelled ? 'cancelled' : 'completed',
                winnerId: winnerId || null,
                player1Status: isCancelled ? 'cancel' : (isHostWin ? 'won' : 'lost'),
                player2Status: isCancelled ? 'cancel' : (isHostWin ? 'lost' : 'won'),
                amount: gameToUpdate.amount,
            };

            const response = await axios.put(
                `${hosturl}/api/update-game/${gameId}`,
                updatedGame
            );

            if (response.data && response.data.message === 'Game updated successfully!') {
                alert('Game updated successfully');
                setGames(games.map(game => game.gameId === gameId ? { ...game, ...updatedGame } : game));
            } else {
                console.error('Failed to update: ', response.data);
                alert('Failed to update game status');
            }
        } catch (error) {
            console.error("Error saving game:", error);
            alert('Error saving game data');
        }
    };

    const filteredGames = games.filter((game) => {
        const matchesRoom = searchRoomCode === '' || game.roomCode.includes(searchRoomCode);
        const matchesGame = searchGameId === '' || game.gameId.includes(searchGameId);

        const gameStatus = game?.gameRecordId?.status;

        let matchesTab = true;

        if (activeTab === 'pending') {
            matchesTab = !game?.winnerId; // winnerId is null => pending
        } else if (activeTab === 'clear') {
            matchesTab = !!game?.winnerId; // winnerId exists => cleared
        }

        return matchesRoom && matchesGame && matchesTab;
    });
    console.log(filteredGames);


    const getHostAndPlayer = (game) => {
        if (!game?.gameRecordId || !game?.player1Id || !game?.player2Id) return {};
        const hostId = game.gameRecordId.userid;
        const isPlayer1Host = game.player1Id._id === hostId;
        return {
            host: isPlayer1Host ? game.player1Id : game.player2Id,
            player: isPlayer1Host ? game.player2Id : game.player1Id,
            hostStatus: isPlayer1Host ? game.player1Status : game.player2Status,
            playerStatus: isPlayer1Host ? game.player2Status : game.player1Status,
        };
    };



    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">
                Games/ {new Date().toLocaleTimeString()}
            </h2>

            {/* Search */}
            <div className="flex gap-4 mb-4 flex-wrap items-center">
                <input
                    type="text"
                    placeholder="Enter Room Code"
                    value={searchRoomCode}
                    onChange={(e) => setSearchRoomCode(e.target.value)}
                    className="input input-bordered w-48"
                />
                <input
                    type="text"
                    placeholder="Enter Game ID"
                    value={searchGameId}
                    onChange={(e) => setSearchGameId(e.target.value)}
                    className="input input-bordered w-48"
                />
                <button className="btn btn-info text-white">
                    <ArrowPathIcon className="w-5 h-5 mr-1" /> Search Games
                </button>
            </div>
            <div className="flex gap-4 mb-6">
                <button
                    onClick={() => setActiveTab('pending')}
                    className={`btn ${activeTab === 'pending' ? 'btn-primary' : 'btn-ghost'}`}
                >
                    <TrophyIcon className="w-5 h-5 mr-1" />
                    Pending
                </button>
                <button
                    onClick={() => setActiveTab('clear')}
                    className={`btn ${activeTab === 'clear' ? 'btn-primary' : 'btn-ghost'}`}
                >
                    <UserIcon className="w-5 h-5 mr-1" />
                    Cleared
                </button>
            </div>
            {/* Table */}
            {loading ? (
                <div className="text-center text-lg font-semibold">Loading...</div>
            ) : error ? (
                <div className="text-red-500 text-center">{error}</div>
            ) : (
                <div className="overflow-x-auto bg-white rounded-lg shadow">
                    <table className="table table-zebra w-full">
                        <thead className="bg-gray-100">
                            <tr>
                                <th>Game ID</th>
                                <th>Room Code</th>
                                <th>Players</th>
                                <th>Host Result</th>
                                <th>Player Result</th>
                                <th>Screenshot</th>
                                <th>Winner</th>
                                <th className="text-end">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredGames?.map((game) => {
                                const { host, player, hostStatus, playerStatus } = getHostAndPlayer(game);
                                return (
                                    <tr key={game._id} className="align-top">
                                        <td>
                                            <div className="flex flex-col gap-2">
                                                <span className="font-semibold">{game.gameId}</span>
                                            </div>
                                        </td>
                                        <td>{game.roomCode}</td>
                                        <td>
                                            <div className="flex items-center justify-center gap-2 mb-1">
                                                <span className="text-blue-600 font-semibold text-sm">
                                                    {host?.nickname}{' '}
                                                    <span className="text-gray-800 text-xs font-bold">                                                        (₹{(host?.totalAmount || 0).toFixed(2)})
                                                    </span>
                                                </span>
                                                <div className="bg-gray-300 text-gray-700 rounded px-2 py-0.5 text-xs font-semibold">VS</div>
                                                <span className="text-green-600 font-semibold text-sm">
                                                    {player?.nickname}{' '}
                                                    <span className="text-gray-800 text-xs font-bold">
                                                        (₹{(player?.totalAmount || 0).toFixed(2)})
                                                    </span>
                                                </span>
                                            </div>
                                            <div className="text-center text-xs">
                                                Amount: <span className="font-bold">₹{game.amount}</span>
                                            </div>
                                        </td>
                                        <td className="text-sm font-medium">{hostStatus || <span className="text-gray-400">—</span>}</td>
                                        <td className="text-sm font-medium">{playerStatus || <span className="text-gray-400">—</span>}</td>
                                        <td>
                                            <img
                                                src={`${hosturl}${game?.screenshot}`}
                                                alt="screenshot"
                                                className="cursor-pointer rounded shadow-sm"
                                                style={{ height: 100, width: 100 }}
                                                onClick={() => setSelectedImage(`${hosturl}${game?.screenshot}`)}
                                            />
                                        </td>
                                        <td className="text-sm font-medium">{game?.winnerId?.nickname || <span className="text-gray-400">—</span>}</td>
                                        <td className="text-end">
                                            <div className="flex flex-col items-end space-y-2">
                                                <button
                                                    className="btn btn-xs bg-blue-600 hover:bg-blue-700 text-white"
                                                    onClick={() => updateGameStatus(game.gameId, host?._id, true)}
                                                >
                                                    <CheckCircleIcon className="w-4 h-4 mr-1" /> HOST WIN
                                                </button>
                                                <button
                                                    className="btn btn-xs bg-green-600 hover:bg-green-700 text-white"
                                                    onClick={() => updateGameStatus(game.gameId, player?._id, false)}
                                                >
                                                    <CheckCircleIcon className="w-4 h-4 mr-1" /> PLAYER WIN
                                                </button>
                                                <button
                                                    className="btn btn-xs bg-yellow-500 hover:bg-yellow-600 text-black"
                                                    onClick={() => updateGameStatus(game.gameId, null, false, true)}
                                                >
                                                    <XCircleIcon className="w-4 h-4 mr-1" /> CANCEL
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
            {selectedImage && (
                <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
                    <div className="relative">
                        <button
                            onClick={() => setSelectedImage(null)}
                            className="absolute top-2 right-2 text-white bg-black bg-opacity-50 rounded-full p-2 hover:bg-opacity-80"
                        >
                            ✖
                        </button>
                        <img
                            src={selectedImage}
                            alt="Full Screenshot"
                            className="max-h-[90vh] max-w-[90vw] rounded shadow-lg"
                        />
                    </div>
                </div>
            )}

        </div>
    );
};

export default AdminGames;
