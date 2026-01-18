import React, { useEffect, useState } from "react";
import {
  EyeIcon,
  FlagIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { hosturl } from "../constants/constant";

const ClientsTable = () => {
  const navigate = useNavigate();
  const [clients, setClients] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("All");

  const token = localStorage.getItem("token"); // Ensure token is stored in localStorage

  // Fetch clients from API
  const fetchClients = async () => {
    try {
      const response = await axios.get(`${hosturl}/client/auth/clients`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setClients(response.data || []);
    } catch (error) {
      console.error("Failed to fetch clients:", error);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleViewDetails = (client) => {
    navigate("/client/detail", { state: { client } });
  };

const handleToggleBlock = async (client) => {
  try {
    await axios.patch(
      `${hosturl}/client/auth/admin/update`,
      {
        _id: client._id,
        isBlocked: !client.isBlocked, 
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    fetchClients(); // Refresh client list
  } catch (error) {
    console.error("Failed to update client:", error);
  }
};


  const filteredClients = clients.filter((client) => {
    const nameMatch = client.name.toLowerCase().includes(searchTerm.toLowerCase());
    const companyMatch = client.companyName.toLowerCase().includes(searchTerm.toLowerCase());
    const mobileMatch = client.number.includes(searchTerm);
    const emailMatch = client.email.toLowerCase().includes(searchTerm.toLowerCase());

    // Simulated project count logic if needed
    const projectCount = client.projects || 0;

    const filterMatch =
      filter === "All" ||
      (filter === "New" && projectCount === 0) ||
      (filter === "Pending" && projectCount > 0 && projectCount < 5) ||
      (filter === "Completed" && projectCount >= 5);

    return (nameMatch || companyMatch || mobileMatch || emailMatch) && filterMatch;
  });

  return (
    <div className="p-6">
      <div className="mb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h4 className="text-lg font-bold">Clients</h4>

        <div className="relative w-full md:w-1/2">
          <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search by name, mobile, email, Company..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={searchTerm}
            onChange={handleSearch}
          />
        </div>

        <div className="tabs tabs-boxed rounded-full bg-gray-100 p-1 flex">
          {["All", "New", "Pending", "Completed"].map((tab) => (
            <a
              key={tab}
              href="#"
              className={`tab rounded-full px-4 py-2 text-sm font-medium ${
                filter === tab
                  ? "bg-blue-500 text-white"
                  : "text-gray-700 hover:bg-blue-100"
              }`}
              onClick={() => setFilter(tab)}
            >
              {tab}
            </a>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-gray-200 mt-8">
        <table className="table w-full">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th>Name</th>
              <th>Company Name</th>
              <th>Company Type</th>
              <th>Mobile Number</th>
              <th>Email ID</th>
              <th>Status</th>
              <th>Operations</th>
            </tr>
          </thead>
          <tbody>
            {filteredClients.map((client, index) => (
              <tr
                key={client._id}
                className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                <td>{client.name}</td>
                <td>{client.companyName}</td>
                <td>{client.companyType}</td>
                <td>{client.number}</td>
                <td>{client.email}</td>
                <td>
                  <span
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      client.isBlocked
                        ? "bg-red-200 text-red-800"
                        : "bg-green-200 text-green-800"
                    }`}
                  >
                    {client.isBlocked ? "Blocked" : "Active"}
                  </span>
                </td>
                <td className="flex gap-2">
                  <button
                    className="btn btn-sm bg-blue-500 text-white hover:bg-blue-600 flex items-center gap-1 rounded-full"
                    onClick={() => handleViewDetails(client)}
                  >
                    <EyeIcon className="h-4 w-4" /> View
                  </button>
                  <button
                    className={`btn btn-sm ${
                      client.isBlocked ? "bg-green-500" : "bg-red-500"
                    } text-white hover:opacity-90 flex items-center gap-1 rounded-full`}
                    onClick={() => handleToggleBlock(client)}
                  >
                    <FlagIcon className="h-4 w-4" />{" "}
                    {client.isBlocked ? "Unblock" : "Block"}
                  </button>
                </td>
              </tr>
            ))}
            {filteredClients.length === 0 && (
              <tr>
                <td colSpan="7" className="text-center py-4">
                  No clients found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ClientsTable;
