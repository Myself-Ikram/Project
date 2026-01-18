import React from "react";
import { useNavigate } from "react-router-dom";

const ClientStaffTable = () => {
  const navigate = useNavigate();

  const staffData = [
    {
      name: "Rahul Agarwal",
      email: "Rahul@gmail.com",
      mobile: "9012345678",
    },
    {
      name: "Rahul Agarwal",
      email: "Rahul@gmail.com",
      mobile: "9012345678",
    },
    {
      name: "Rahul Agarwal",
      email: "Rahul@gmail.com",
      mobile: "9012345678",
    },
    {
      name: "Rahul Agarwal",
      email: "Rahul@gmail.com",
      mobile: "9012345678",
    },
    {
      name: "Rahul Agarwal",
      email: "Rahul@gmail.com",
      mobile: "9012345678",
    },
  ];

  return (
    <div className="p-6 ">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="btn btn-ghost flex items-center mb-4 text-blue-600"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-5 w-5"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back
      </button>

      <h2 className="text-xl font-semibold mb-4">Client Staff</h2>
      <div className="overflow-x-auto shadow-md rounded-lg max-w-2xl">
        <table className="table w-full table-zebra">
          <thead className="bg-base-200">
            <tr>
              <th>Name</th>
              <th>Email Id</th>
              <th>Mobile Number</th>
            </tr>
          </thead>
          <tbody>
            {staffData.map((staff, index) => (
              <tr key={index}>
                <td>{staff.name}</td>
                <td>
                  <a href={`mailto:${staff.email}`} className="text-blue-600 underline">
                    {staff.email}
                  </a>
                </td>
                <td>{staff.mobile}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ClientStaffTable;
