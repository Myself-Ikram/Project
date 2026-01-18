import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { hosturl } from '../constants/constant';

const ClientLocations = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const clientId = location.state?.clientId;

  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchLocations = async () => {
      if (!clientId) return;

      try {
        const response = await axios.get(
          `${hosturl}/client/auth/locations/${clientId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setLocations(response.data.locations || []);
      } catch (error) {
        console.error("Error fetching client locations:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchLocations();
  }, [clientId, token]);

  if (loading) {
    return <div className="p-6">Loading locations...</div>;
  }

  return (
    <div className="p-6 bg-white space-y-4">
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

      <h3 className="text-lg font-semibold">Locations</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {locations.length === 0 ? (
          <p>No locations found.</p>
        ) : (
          locations.map((loc, i) => (
            <div key={loc._id || i} className="shadow-md p-4 rounded-md space-y-4">
              <div>
                <label className="text-sm font-semibold block mb-1">Name:</label>
                <input
                  type="text"
                  value={loc.name}
                  className="input input-bordered w-full"
                  readOnly
                />
              </div>

              <div>
                <label className="text-sm font-semibold block mb-1">Address:</label>
                <textarea
                  value={loc.address}
                  className="textarea textarea-bordered w-full h-24"
                  readOnly
                />
              </div>

              <div>
                <label className="text-sm font-semibold block mb-1">State:</label>
                <input
                  type="text"
                  value={loc.state}
                  className="input input-bordered w-full"
                  readOnly
                />
              </div>

              <div>
                <label className="text-sm font-semibold block mb-1">City:</label>
                <input
                  type="text"
                  value={loc.city}
                  className="input input-bordered w-full"
                  readOnly
                />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ClientLocations;
