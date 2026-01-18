import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { hosturl } from '../constants/constant'; // Make sure hosturl is correct!

const ApprovedProjectsTable = () => {
  const navigate = useNavigate();
  const [projects, setProjects] = useState([]);

  // Fetch approved and paid projects on mount
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const token = localStorage.getItem('token');
        const { data } = await axios.get(
          `${hosturl}/project/intial/approved`, {
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        );
        setProjects(data);
      } catch (err) {
        console.error('Error fetching projects:', err.response?.data || err.message);
      }
    };

    fetchProjects();
  }, []);

  // Handlers
  const handleAccept = (id) => {
    navigate('/project/approval', { state: { id } });
  };

  const handleReject = (id) => {
    navigate('/project/rejection', { state: { id } });
  };

  return (
    <div className="p-4 shadow-xl border border-gray-300 rounded-lg bg-white mt-8 mx-5 mb-5">
      <h2 className="text-xl font-semibold">Approved Projects</h2>
      <p className="text-sm text-gray-500 mb-4">
        These are approved projects with payment status "paid"
      </p>

      <div className="overflow-x-auto">
        <table className="table table-zebra w-full">
          <thead>
            <tr>
              <th>ID</th>
              <th>Company Name</th>
              <th>Project Name</th>
              <th>Total</th>
              <th>Type</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.length > 0 ? (
              projects.map((proj, idx) => (
                <tr key={proj._id || idx}>
                  <td>{proj.Id || proj._id}</td>
               <td>
                {proj.clientId ? (
                  <button
                    onClick={() =>
                      navigate('/client/detail', {
                        state: { client: proj.clientId }, // 👈 pass the full client object
                      })
                    }
                    className="text-blue-600 hover:underline cursor-pointer"
                  >
                    {proj.clientId.companyName || "Unknown"}
                  </button>
                ) : (
                  "Unknown"
                )}
              </td>          
                      <td>{proj.name}</td>
                  <td>{proj.total}</td>
                  <td>{proj.type}</td>
                  <td className="flex gap-2">
                    <button
                      className="btn btn-sm bg-green-100 text-green-700 border border-green-500 hover:bg-green-200"
                      onClick={() => handleAccept(proj._id)}
                    >
                      ✅ Assign
                    </button>
                    {/* <button
                      className="btn btn-sm bg-red-100 text-red-700 border border-red-500 hover:bg-red-200"
                      onClick={() => handleReject(proj._id)}
                    >
                      ❌ Reject
                    </button> */}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center text-gray-500">
                  No approved projects found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ApprovedProjectsTable;
