import React from 'react';
import { FiArrowLeft } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const locations = [
  {
    name: 'L1 - Hyd',
    address: '# 4-6-787,\nKrishna Nagar Colony\nBhoiguda,',
    state: 'Telangana',
    city: 'Hyderabad',
  },
  {
    name: 'L1 - Hyd',
    address: '# 4-6-787,\nKrishna Nagar Colony\nBhoiguda,',
    state: 'Telangana',
    city: 'Hyderabad',
  },
];

const ClientLocations = () => {
const navigate = useNavigate();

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
        {locations.map((loc, i) => (
          <div key={i} className="shadow-md p-4 rounded-md space-y-4">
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
              <select className="select select-bordered w-full" defaultValue={loc.state}>
                <option>{loc.state}</option>
              </select>
            </div>

            <div>
              <label className="text-sm font-semibold block mb-1">City:</label>
              <select className="select select-bordered w-full" defaultValue={loc.city}>
                <option>{loc.city}</option>
              </select>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ClientLocations;
