import React, { useEffect, useState } from "react";
import { hosturl } from "../constants/constant";
import { useNavigate } from "react-router-dom";

const ClientMessages = () => {
  const [messages, setMessages] = useState([]);
  const [statusFilter, setStatusFilter] = useState("pending");
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState(null); // for modal
const navigate = useNavigate();

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${hosturl}/client/support/message`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      const data = await res.json();

      if (Array.isArray(data)) {
        setMessages(data);
      } else if (Array.isArray(data.data)) {
        setMessages(data.data);
      } else {
        console.error("Unexpected response format:", data);
        setMessages([]);
      }
    } catch (err) {
      console.error("Failed to fetch messages", err);
      setMessages([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleStatusUpdate = async (id) => {
    try {
      const res = await fetch(`${hosturl}/client/support/message/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ status: "cleared" }),
      });

      if (res.ok) {
        await fetchMessages();
      } else {
        console.error("Failed to update status");
      }
    } catch (err) {
      console.error("Error updating status:", err);
    }
  };

  const filteredMessages = messages.filter((msg) =>
    statusFilter === "all" ? true : msg.status === statusFilter
  );

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Client Support Messages</h2>
        <select
          className="select select-primary select-bordered w-44"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="cleared">Cleared</option>
        </select>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-40">
          <span className="loading loading-bars loading-lg text-primary"></span>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-md">
          <table className="table table-zebra table-md">
            <thead className="bg-blue-100 text-blue-900 text-sm uppercase font-semibold">
              <tr>
                <th>Client Name</th>
                <th>Company</th>
                 <th>Number</th>
                <th>Message</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredMessages.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-gray-500">
                    No messages found.
                  </td>
                </tr>
              ) : (
                filteredMessages.map((msg) => (
                  <tr key={msg._id} className="hover">
                    <td className="font-medium">{msg.clientId?.name || "-"}</td>
                    {/* <td>{msg.clientId?.companyName || "-"}</td> */}
                     <td>
                {msg.clientId ? (
                  <button
                    onClick={() =>
                      navigate('/client/detail', {
                        state: { client: msg.clientId }, // 👈 pass the full client object
                      })
                    }
                    className="text-blue-600 hover:underline cursor-pointer"
                  >
                    {msg.clientId.companyName || "Unknown"}
                  </button>
                ) : (
                  "Unknown"
                )}
              </td>
                   <td>{msg.clientId?.number || "-"}</td>
                    <td className="max-w-xs overflow-hidden text-ellipsis whitespace-nowrap">
                      {msg.message}
                    </td>
                    <td>
                      <span
                        className={`badge px-4 py-2 ${
                          msg.status === "pending"
                            ? "badge-warning text-white"
                            : "badge-success text-white"
                        }`}
                      >
                        {msg.status}
                      </span>
                    </td>
                    <td className="flex flex-wrap gap-2">
                      {msg.status === "pending" && (
                        <button
                          className="btn btn-sm btn-success"
                          onClick={() => handleStatusUpdate(msg._id)}
                        >
                          Mark as Cleared
                        </button>
                      )}
                      <button
                        className="btn btn-sm btn-outline btn-info"
                        onClick={() => setSelectedMessage(msg)}
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {selectedMessage && (
        <dialog
          id="viewModal"
          className="modal modal-open"
        >
          <div className="modal-box max-w-2xl">
            <h3 className="font-bold text-lg mb-2">Message Details</h3>
            <div className="space-y-2 text-sm">
              <p><strong>Client Name:</strong> {selectedMessage.clientId?.name}</p>
              <p><strong>Company:</strong> {selectedMessage.clientId?.companyName} ({selectedMessage.clientId?.companyType})</p>
              <p><strong>Mobile:</strong> {selectedMessage.clientId?.number}</p>
              <p><strong>Status:</strong> <span className={`badge ${selectedMessage.status === "pending" ? "badge-warning" : "badge-success"} text-white`}>{selectedMessage.status}</span></p>
              <p><strong>Created At:</strong> {new Date(selectedMessage.createdAt).toLocaleString()}</p>
              <div className="mt-4">
                <strong>Message:</strong>
                <div className="mt-1 bg-gray-100 p-3 rounded max-h-60 overflow-auto border border-gray-300 text-sm whitespace-pre-wrap">
                  {selectedMessage.message}
                </div>
              </div>
            </div>

            <div className="modal-action mt-6">
              <form method="dialog">
                <button
                  className="btn"
                  onClick={() => setSelectedMessage(null)}
                >
                  Close
                </button>
              </form>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
};

export default ClientMessages;
