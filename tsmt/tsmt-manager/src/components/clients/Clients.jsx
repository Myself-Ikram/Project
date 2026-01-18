import React, { useState } from "react";
import { EyeIcon, FlagIcon,MagnifyingGlassIcon  } from "@heroicons/react/24/outline"; // Ensure Heroicons is installed
import { useNavigate } from "react-router-dom"; // Import useNavigate for navigation
const ClientsTable = () => {
    const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("All");

  const handleViewDetails = (client) => {
    navigate("/client/detail", { state: { client } });
  }


  const clients = [
    { name: "Venugopal", company: "Aptacace Innovative Technologies PVT LTD", companyType: "Private Limited", mobile: "9123456780", email: "venu@gmail.com", projects: 5 },
    { name: "Venugopal", company: "Aptacace Innovative Technologies PVT LTD", companyType: "Private Limited", mobile: "9123456780", email: "venu@gmail.com", projects: 0 },
    { name: "Venugopal", company: "Aptacace Innovative Technologies PVT LTD", companyType: "Private Limited", mobile: "9123456780", email: "venu@gmail.com", projects: 2 },
    { name: "Venugopal", company: "Aptacace Innovative Technologies PVT LTD", companyType: "Private Limited", mobile: "9123456780", email: "venu@gmail.com", projects: 3 },
    { name: "Venugopal", company: "Aptacace Innovative Technologies PVT LTD", companyType: "Private Limited", mobile: "9123456780", email: "venu@gmail.com", projects: 8 },
  ];

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
  };

  const filteredClients = clients.filter((client) => {
    return (
      (client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
        client.mobile.includes(searchTerm) ||
        client.email.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (filter === "All" || (filter === "New" && client.projects === 0) || (filter === "Pending" && client.projects > 0 && client.projects < 5) || (filter === "Completed" && client.projects >= 5))
    );
  });

  return (
    <div className="p-6">
      {/* Search and Filter Tabs */}
      <div className="mb-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <h4 className="text-lg font-bold">Clients</h4>
      <div className="relative w-full md:w-1/2">
        <MagnifyingGlassIcon className="h-5 w-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2 pointer-events-none" />
        <input
            type="text"
            placeholder="Search by name, mobile, email, Company, State, City..."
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
              className={`tab rounded-full px-4 py-2 text-sm font-medium ${filter === tab ? "bg-blue-500 text-white" : "text-gray-700 hover:bg-blue-100"}`}
              onClick={() => setFilter(tab)}
            >
              {tab}
            </a>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border border-gray-200 mt-8">
        <table className="table w-full">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th>Name</th>
              <th>Company Name</th>
              <th>Company Type</th>
              <th>Mobile Number</th>
              <th>Email ID</th>
              <th>Projects</th>
              <th>Operations</th>
            </tr>
          </thead>
          <tbody>
            {filteredClients.map((client, index) => (
              <tr
                key={index}
                className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                <td>{client.name}</td>
                <td>{client.company}</td>
                <td>{client.companyType}</td>
                <td>{client.mobile}</td>
                <td>{client.email}</td>
                <td>{client.projects}</td>
                <td className="flex gap-2">
                  <button className="btn btn-sm bg-blue-500 text-white hover:bg-blue-600 flex items-center gap-1 rounded-full"
                    onClick={() => handleViewDetails(client)}>
                    <EyeIcon className="h-4 w-4" /> View
                  </button>
                  <button className="btn btn-sm bg-red-500 text-white hover:bg-red-600 flex items-center gap-1 rounded-full">
                    <FlagIcon className="h-4 w-4" /> Flag
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ClientsTable;
