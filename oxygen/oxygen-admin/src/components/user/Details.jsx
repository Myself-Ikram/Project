import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { hosturl } from "../constants/constant";
import Transactions from "./walletTransactions";

const UserDetails = () => {
    const { id } = useParams();
    const [user, setUser] = useState(null);
    const [showTransactionOverlay, setShowTransactionOverlay] = useState(false);
    const [transactionData, setTransactionData] = useState(null);
    const [showAddNoteModal, setShowAddNoteModal] = useState(false);
    const [showAddKingPassModal, setShowAddKingPassModal] = useState(false);
    const [notes, setNotes] = useState([]); // State to store notes
    const [kingPasses, setKingPasses] = useState([]); // State to store king passes
    const [loadingData, setLoadingData] = useState(true); // Loading state for notes/king passes

    useEffect(() => {
        fetchUserStats();
        fetchUserNotesAndKingPasses(); // Fetch notes and king passes on component mount
    }, [id]);

    const fetchUserStats = async () => {
        try {
            const token = localStorage.getItem("token");
            const res = await axios.get(`${hosturl}/user-stats/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            if (res.data.success) {
                setUser(res.data.data);
            }
        } catch (err) {
            console.error("Failed to fetch user stats", err);
        }
    };

    const fetchUserNotesAndKingPasses = async () => {
        setLoadingData(true);
        try {
            const token = localStorage.getItem("token");
            // Assuming the backend provides a way to get notes/kingpasses for a specific user ID
            // This might be a GET request to /admin/note?userId=ID&type=note
            // or /admin/note?userId=ID&type=kingpass
            // Or a single GET request to /admin/notes-and-kingpass?userId=ID that returns both

            // For simplicity and assuming your backend can filter by type in GET
            // If your backend serves notes/kingpasses from one endpoint and differentiates by type
            // or provides separate endpoints for each, adjust here.
            // I'll assume separate GETs based on `type` query param for now.

            const myData = await axios.get(`${hosturl}/admin/note/${id}`, {
                headers: { Authorization: `Bearer ${token}` },
            })

            if (myData.data?.success) {

                setKingPasses(myData?.data?.data?.filter(i => i?.type === 'kingpass'))
                setNotes(myData?.data?.data?.filter(i => i?.type === 'note')); // Assuming data property holds the array of notes
            }


        } catch (err) {
            console.error("Failed to fetch user notes/king passes", err);
            setNotes([]);
            setKingPasses([]);
        } finally {
            setLoadingData(false);
        }
    };
    console.log(notes);


    const handleBlockUser = async () => {
        const confirmBlock = window.confirm(
            `Are you sure you want to ${user.isBlocked ? "unblock" : "block"} this user?`
        );
        if (!confirmBlock) return;

        try {
            const token = localStorage.getItem("token");
            const res = await axios.patch(
                `${hosturl}/user/block/${user._id}`,
                { isBlocked: !user.isBlocked },
                {
                    headers: { Authorization: `Bearer ${token}` },
                }
            );

            if (res.data.success) {
                alert(`User has been ${!user.isBlocked ? "blocked" : "unblocked"} successfully`);
                fetchUserStats();
            }
        } catch (error) {
            console.error("Error updating user status:", error);
            alert("Failed to update user status.");
        }
    };

    if (!user) return <div className="p-6 text-gray-500">Loading user details...</div>;

    return (
        <div className="bg-white rounded-xl shadow-lg p-6 space-y-6">
            {/* Action Buttons */}
            <div className="flex flex-wrap gap-4 pb-4 border-b border-gray-200">
                <button
                    onClick={() => {
                        setTransactionData({ type: "credit", userId: user._id });
                        setShowTransactionOverlay(true);
                    }}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 text-sm font-medium transition-transform duration-200 transform hover:scale-105 shadow-md"
                >
                    <span className="text-lg">➕</span> Add Money
                </button>

                <button
                    onClick={() => {
                        setTransactionData({ type: "debit", userId: user._id });
                        setShowTransactionOverlay(true);
                    }}
                    className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 text-sm font-medium transition-transform duration-200 transform hover:scale-105 shadow-md"
                >
                    <span className="text-lg">➖</span> Debit Money
                </button>

                <button
                    onClick={handleBlockUser}
                    className={`${user?.isBlocked ? "bg-yellow-600 hover:bg-yellow-700" : "bg-red-500 hover:bg-red-600"
                        } text-white px-5 py-2.5 rounded-lg flex items-center gap-2 text-sm font-medium transition-transform duration-200 transform hover:scale-105 shadow-md`}
                >
                    <span className="text-lg">{user?.isBlocked ? "✅" : "🚫"}</span>
                    {user?.isBlocked ? "Unblock User" : "Block User"}
                </button>

                <a
                    href={`https://wa.me/91${user.phoneNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 text-sm font-medium transition-transform duration-200 transform hover:scale-105 shadow-md"
                >
                    <span className="text-lg">💬</span> WhatsApp
                </a>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-4 text-sm">
                <InfoBox label="NAME" value={user.nickname} />
                <InfoBox label="MOBILE" value={user.phoneNumber} />
                <InfoBox label="DEPOSIT BALANCE" value={`${user.depositBalance} RS`} />
                <InfoBox label="WITHDRAW BALANCE" value={`${user.withdrawBalance.toFixed(2)} RS`} />
                <InfoBox label="TOTAL BALANCE" value={`${user.totalAmount.toFixed(2)} RS`} />
                <InfoBox label="TOTAL DEPOSIT" value={`${user.totalDeposit} RS`} />
                <InfoBox label="TOTAL WITHDRAW" value={`${user.totalWithdraw} RS`} />
                <InfoBox label="TOTAL COMMISSION" value={`${user.totalCom || 0} RS`} />

                <InfoBox label="GAMES PLAYED" value={user.gamesPlayed} />
                <InfoBox label="GAMES WON" value={user.gamesWon} />
                <InfoBox label="GAMES LOST" value={user.gamesLost} />
                <InfoBox label="GAMES CANCELLED" value={user.gamesCancelled} />
                <InfoBox label="REFERRALS" value={0} />
                <InfoBox label="TOTAL REF EARNINGS" value={`0 RS`} />
                <InfoBox label="REFERRED BY" value="NONE" />
                <div className="col-span-1 sm:col-span-2">
                    <InfoBox label="LAST LOGIN" value={new Date(user.lastPlayedGame).toLocaleString()} />
                </div>
            </div>

            {/* New Buttons Added Here */}
            <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-200">
                <button
                    onClick={() => setShowAddNoteModal(true)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 text-sm font-medium transition-transform duration-200 transform hover:scale-105 shadow-md"
                >
                    <span className="text-lg">📅</span> Add Note
                </button>
                <button
                    onClick={() => setShowAddKingPassModal(true)}
                    className="bg-cyan-600 hover:bg-cyan-700 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 text-sm font-medium transition-transform duration-200 transform hover:scale-105 shadow-md"
                >
                    <span className="text-lg">👑</span> Add King Pass
                </button>
            </div>

            {/* Notes and King Pass Tables */}
            <div className="pt-6 border-t border-gray-200">
                {loadingData ? (
                    <div className="text-gray-500">Loading notes and king passes...</div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-6">
                        <div className="w-full lg:w-1/2">
                            <NotesTable notes={notes} onDataUpdated={fetchUserNotesAndKingPasses} userId={user._id} />
                        </div>
                        <div className="w-full lg:w-1/2">
                            <KingPassTable kingPasses={kingPasses} onDataUpdated={fetchUserNotesAndKingPasses} userId={user._id} />
                        </div>
                    </div>
                )}
            </div>

            {/* Modals (existing) */}
            {showTransactionOverlay && (
                <div className="fixed inset-0 bg-opacity-20 flex justify-center items-center z-50 bg-grey">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg relative">
                        <button
                            className="absolute top-2 right-2 text-gray-500 hover:text-black"
                            onClick={() => setShowTransactionOverlay(false)}
                        >
                            ✖
                        </button>
                        <Transactions
                            type={transactionData.type}
                            userId={transactionData.userId}
                            onClose={() => setShowTransactionOverlay(false)}
                        />
                    </div>
                </div>
            )}

            {showAddNoteModal && (
                <AddNoteModal
                    userId={user._id}
                    onClose={() => setShowAddNoteModal(false)}
                    onNoteAdded={fetchUserNotesAndKingPasses} // Re-fetch notes after adding
                />
            )}

            {showAddKingPassModal && (
                <AddKingPassModal
                    userId={user._id}
                    onClose={() => setShowAddKingPassModal(false)}
                    onKingPassAdded={fetchUserNotesAndKingPasses} // Re-fetch king passes after adding
                />
            )}
        </div>
    );
};

// 🔹 Reusable info box
export const InfoBox = ({ label, value }) => (
    <div>
        <div className="font-semibold bg-gray-700 text-white px-3 py-2 rounded-t-md">{label}</div>
        <div className="border border-gray-300 px-3 py-2 rounded-b-md text-gray-800">{value}</div>
    </div>
);

export default UserDetails;

const AddNoteModal = ({ userId, onClose, onNoteAdded }) => {
    const [note, setNote] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const handleSubmitNote = async () => {
        if (!note.trim()) {
            setError("Note cannot be empty.");
            return;
        }

        setLoading(true);
        setError(null);
        setSuccess(false);

        try {
            const token = localStorage.getItem("token");
            const res = await axios.post(
                `${hosturl}/admin/note`, // <--- Changed to /admin/note
                {
                    userId, // Pass userId
                    type: 'note', // <--- Explicitly set type to 'note'
                    note,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (res.data.success) {
                setSuccess(true);
                setNote("");
                onNoteAdded();
                setTimeout(onClose, 1500);
            } else {
                setError(res.data.message || "Failed to add note.");
            }
        } catch (err) {
            console.error("Error adding note:", err);
            setError("An error occurred while adding the note.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-opacity-40 flex justify-center items-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg relative">
                <button
                    className="absolute top-3 right-3 text-gray-500 hover:text-black text-2xl"
                    onClick={onClose}
                >
                    &times;
                </button>
                <h2 className="text-xl font-semibold mb-4">Add Note</h2>
                <textarea
                    className="w-full p-3 border border-gray-300 rounded-md mb-4 focus:ring-blue-500 focus:border-blue-500 resize-y"
                    rows="4"
                    placeholder="Enter your note here..."
                    value={note}
                    onChange={(e) => {
                        setNote(e.target.value);
                        setError(null);
                    }}
                ></textarea>
                {error && <p className="text-red-500 text-sm mb-3">{error}</p>}
                {success && <p className="text-green-500 text-sm mb-3">Note added successfully!</p>}
                <div className="flex justify-end space-x-3">
                    <button
                        onClick={onClose}
                        className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                        disabled={loading}
                    >
                        Close
                    </button>
                    <button
                        onClick={handleSubmitNote}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 text-sm font-medium transition-transform duration-200 transform hover:scale-105 shadow-md"
                        disabled={loading}
                    >
                        {loading ? "Adding..." : "Add Note"}
                    </button>
                </div>
            </div>
        </div>
    );
};


const AddKingPassModal = ({ userId, onClose, onKingPassAdded }) => {
    const [amount, setAmount] = useState("");
    const [transactionId, setTransactionId] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    const handleSubmitKingPass = async () => {
        if (!amount.trim() || !transactionId.trim()) {
            setError("Both amount and transaction ID are required.");
            return;
        }
        if (isNaN(amount) || parseFloat(amount) <= 0) {
            setError("Please enter a valid positive amount.");
            return;
        }

        setLoading(true);
        setError(null);
        setSuccess(false);

        try {
            const token = localStorage.getItem("token");


            const res = await axios.post(
                `${hosturl}/admin/note`, // <--- Changed to /admin/note
                {
                    userId, // Pass userId
                    type: 'kingpass', // <--- Explicitly set type to 'kingpass'
                    amount: parseFloat(amount),
                    transactionId,
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (res.data.success) {
                setSuccess(true);
                setAmount("");
                setTransactionId("");
                onKingPassAdded();
                setTimeout(onClose, 1500);
            } else {
                setError(res.data.message || "Failed to add King Pass.");
            }
        } catch (err) {
            console.error("Error adding King Pass:", err);
            setError("An error occurred while adding the King Pass.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-opacity-40 flex justify-center items-center z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg relative">
                <button
                    className="absolute top-3 right-3 text-gray-500 hover:text-black text-2xl"
                    onClick={onClose}
                >
                    &times;
                </button>
                <h2 className="text-xl font-semibold mb-4">Add King Pass</h2>
                <div className="space-y-4">
                    <input
                        type="number"
                        className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Enter Amount Added"
                        value={amount}
                        onChange={(e) => {
                            setAmount(e.target.value);
                            setError(null);
                        }}
                    />
                    <input
                        type="text"
                        className="w-full p-3 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Enter Transaction id"
                        value={transactionId}
                        onChange={(e) => {
                            setTransactionId(e.target.value);
                            setError(null);
                        }}
                    />
                </div>
                {error && <p className="text-red-500 text-sm mt-3">{error}</p>}
                {success && <p className="text-green-500 text-sm mt-3">King Pass added successfully!</p>}
                <div className="flex justify-end space-x-3 mt-6">
                    <button
                        onClick={onClose}
                        className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                        disabled={loading}
                    >
                        Close
                    </button>
                    <button
                        onClick={handleSubmitKingPass}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-lg flex items-center gap-2 text-sm font-medium transition-transform duration-200 transform hover:scale-105 shadow-md"
                        disabled={loading}
                    >
                        {loading ? "Adding..." : "Add King Pass"}
                    </button>
                </div>
            </div>
        </div>
    );
};

const NotesTable = ({ notes, onDataUpdated, userId }) => {

    const handleDeleteNote = async (noteId) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this note?");
        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem("token");
            const res = await axios.delete(
                `${hosturl}/admin/note/${noteId}`, // Assuming a DELETE endpoint for notes
                { headers: { Authorization: `Bearer ${token}` } }
            );

            if (res.data.success) {
                alert("Note deleted successfully!");
                onDataUpdated(); // Re-fetch data to update the table
            } else {
                alert(res.data.message || "Failed to delete note.");
            }
        } catch (error) {
            console.error("Error deleting note:", error);
            alert("An error occurred while deleting the note.");
        }
    };


    return (
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
            {notes.length === 0 ? (
                <p className="text-gray-500 text-sm">No notes found for this user.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    #
                                </th>

                                <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Note
                                </th>
                                <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Time
                                </th>
                                <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {notes.map((note, index) => (
                                <tr key={note._id}>
                                    <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">{index + 1}</td>
                                    <td className="px-3 py-2 text-sm text-gray-900 max-w-xs overflow-hidden text-ellipsis">{note.note}</td>
                                    <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">
                                        {new Date(note.createdAt).toLocaleString()}
                                    </td>
                                    <td className="px-3 py-2 whitespace-nowrap text-sm font-medium">
                                        <button
                                            onClick={() => handleDeleteNote(note._id)}
                                            className="text-red-600 hover:text-red-900 text-xs font-semibold"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};


const KingPassTable = ({ kingPasses, onDataUpdated, userId }) => {

    const handleDeleteKingPass = async (kingPassId) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this King Pass entry?");
        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem("token");
            const res = await axios.delete(
                `${hosturl}/admin/kingpass/${kingPassId}`, // Assuming a DELETE endpoint for king passes
                { headers: { Authorization: `Bearer ${token}` } }
            );

            if (res.data.success) {
                alert("King Pass entry deleted successfully!");
                onDataUpdated(); // Re-fetch data to update the table
            } else {
                alert(res.data.message || "Failed to delete King Pass entry.");
            }
        } catch (error) {
            console.error("Error deleting King Pass entry:", error);
            alert("An error occurred while deleting the King Pass entry.");
        }
    };


    return (
        <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
            {kingPasses.length === 0 ? (
                <p className="text-gray-500 text-sm">No King Pass entries found for this user.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    #
                                </th>

                                <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Amount
                                </th>
                                <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Transaction ID
                                </th>
                                <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Time
                                </th>
                                <th scope="col" className="px-3 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                    Actions
                                </th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {kingPasses.map((kp, index) => (
                                <tr key={kp._id}>
                                    <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">{index + 1}</td>
                                    <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">{kp.amount} RS</td>
                                    <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">{kp.transactionId}</td>
                                    <td className="px-3 py-2 whitespace-nowrap text-sm text-gray-900">
                                        {new Date(kp.createdAt).toLocaleString()}
                                    </td>
                                    <td className="px-3 py-2 whitespace-nowrap text-sm font-medium">
                                        <button
                                            onClick={() => handleDeleteKingPass(kp._id)}
                                            className="text-red-600 hover:text-red-900 text-xs font-semibold"
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

