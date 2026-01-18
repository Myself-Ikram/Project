import React from "react";
import { useNavigate } from "react-router-dom";
const PendingClientRequest = () => {
    const navigate = useNavigate();
  const requests = [
    {
      id: "TSMT34",
      company: "Global Motors",
      contact: "Arun Kumar",
      email: "Arun@gmail.com",
      vehicles: 123,
      asset: 453,
    },
    {
      id: "TSMT34",
      company: "Global Motors",
      contact: "Arun Kumar",
      email: "Arun@gmail.com",
      vehicles: 123,
      asset: 453,
    },
    {
      id: "TSMT34",
      company: "Global Motors",
      contact: "Arun Kumar",
      email: "Arun@gmail.com",
      vehicles: 123,
      asset: 453,
    },
  ];

  const handleApprove = (id) => {
    window.scrollTo(0, 0); // Scroll to top
    navigate("/project/approval");
  }
    const handleReject = (id) => {
    window.scrollTo(0, 0); // Scroll to top
       navigate("/project/rejection");
    };

  return (
    <div className="p-4 shadow-xl border border-gray-300 rounded-lg bg-white mt-8 mx-5 mb-5">
      <h2 className="text-xl font-semibold">Pending Client Request</h2>
      <p className="text-sm text-gray-500 mb-4">
        Review and approve new client registrations
      </p>
      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th>ID</th>
              <th>Company name</th>
              <th>Contact person</th>
              <th>Email</th>
              <th>Vehicles</th>
              <th>Asset</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((item, index) => (
              <tr key={index}>
                <td>{item.id}</td>
                <td>{item.company}</td>
                <td>{item.contact}</td>
                <td>{item.email}</td>
                <td>{item.vehicles}</td>
                <td>{item.asset}</td>
                <td className="flex flex-wrap gap-2">
                  <button className="btn btn-sm bg-gray-300 hover:bg-gray-400 text-black">
                    View
                  </button>
                  <button className="btn btn-sm bg-green-100 text-green-700 border border-green-500 hover:bg-green-200"
                     onClick={() => handleApprove(item.id)}>
                    ✅ Approve
                  </button>
                  <button className="btn btn-sm bg-red-100 text-red-700 border border-red-500 hover:bg-red-200"
                     onClick={() => handleReject(item.id)}>
                    ❌ Reject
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

export default PendingClientRequest;
