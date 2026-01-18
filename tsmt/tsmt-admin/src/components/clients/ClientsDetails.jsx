import React, { useEffect, useState } from 'react';
import { useLocation,Link } from "react-router-dom";
import axios from 'axios';
import NewProjectsRequests from './NewProjectrequests';
import ApprovalPendingProjects from './ApprovalPendingprojects';
import AllClientProjects from './AllClientProjects';
import { hosturl } from '../constants/constant'; // adjust as needed

const ClientView = () => {
  const location = useLocation();
  const clientFromState = location.state?.client; // passed from navigation
  const [client, setClient] = useState(null);
  const [isActive, setIsActive] = useState(false);

  const token = localStorage.getItem("token");

  const fetchClientDetails = async () => {
    try {
      const response = await axios.get(
        `${hosturl}/client/auth/admin/specific/${clientFromState._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setClient(response.data);
      setIsActive(response.data.isActive);
    } catch (error) {
      console.error("Error fetching client details:", error);
    }
  };

  useEffect(() => {
    if (clientFromState?._id) {
      fetchClientDetails();
    }
  }, [clientFromState]);

  const handleToggle = () => {
    setIsActive(prev => !prev);
    // Optionally: update isActive in backend here
  };

  if (!client) {
    return <div className="p-4">Loading client details...</div>;
  }

  return (
    <>
      <div className="card bg-base-100 shadow-xl mb-6 mx-4">
        <div className="card-body">
          <div className="flex justify-between items-center mb-4">
            <h2 className="card-title text-xl font-bold">
              {client.companyName}
            </h2>

            <div className="flex items-center space-x-2">
              <span className="text-sm">{isActive ? 'Active' : 'Inactive'}</span>
              <div
                onClick={handleToggle}
                className={`w-12 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-300 ${
                  isActive ? 'bg-green-500' : 'bg-red-500'
                }`}
              >
                <div
                  className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${
                    isActive ? 'translate-x-6' : ''
                  }`}
                ></div>
              </div>
            </div>
          </div>

          <div className="text-sm text-gray-700 mb-4">
            <p className="font-semibold">{client.name}</p>
            <p>Client</p>
            <p>{client.email}</p>
            <p className="mt-2 font-semibold">Primary Address:</p>
            {client.locations.length > 0 ? (
              <>
                <p>{client.locations[0]?.address}</p>
                <p>{client.locations[0]?.city}</p>
                <p>{client.locations[0]?.state}</p>
              </>
            ) : (
              <p>No address available</p>
            )}
          </div>

          <div className="flex flex-col space-y-2 text-sm">
          <p>
            Depreciation: <Link
              to="/client/depreciation"
              state={{ clientId: client._id }}
              className="link link-primary"
            >
              View
            </Link>
          </p>

          <p>
            Staff: <Link
              to="/client/staff"
              state={{ clientId: client._id }}
              className="link link-primary"
            >
              View
            </Link>
          </p>

          <p>
            Locations ({client.locations.length}): <Link
              to="/client/locations"
              state={{ clientId: client._id }}
              className="link link-primary"
            >
              View
            </Link>
          </p>
          </div>
        </div>
      </div>

      <NewProjectsRequests />
      <ApprovalPendingProjects />
      <AllClientProjects />
    </>
  );
};

export default ClientView;
