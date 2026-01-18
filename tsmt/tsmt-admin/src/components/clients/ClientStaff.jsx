import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";
import { hosturl } from "../constants/constant";

const ClientStaffTable = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const clientId = location.state?.clientId;

  const [staffData, setStaffData] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchStaff = async () => {
      if (!clientId) return;

      try {
        const response = await axios.get(
          `${hosturl}/client/staff/${clientId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setStaffData(response.data.staff || []);
      } catch (error) {
        console.error("Error fetching staff data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStaff();
  }, [clientId, token]);

  if (loading) {
    return <div className="p-6">Loading staff data...</div>;
  }

  return (
    <div className="p-6">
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

      {staffData.length === 0 ? (
        <p>No staff found for this client.</p>
      ) : (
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
              {staffData.map((staff) => (
                <tr key={staff._id}>
                  <td>{staff.name}</td>
                  <td>
                    <a href={`mailto:${staff.email}`} className="text-blue-600 underline">
                      {staff.email}
                    </a>
                  </td>
                  <td>{staff.phoneNumber}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ClientStaffTable;
