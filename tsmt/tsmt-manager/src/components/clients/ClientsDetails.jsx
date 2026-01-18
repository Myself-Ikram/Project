import React, { useState } from 'react';
import NewProjectsRequests from './NewProjectrequests';
import ApprovalPendingProjects from './ApprovalPendingprojects';
import AllClientProjects from './AllClientProjects';

const ClientView = () => {
  const [isActive, setIsActive] = useState(false);

  const handleToggle = () => {
    setIsActive(prev => !prev);
  };

  return (
    <>
    <div className="card  bg-base-100 shadow-xl mb-6 mx-4">
      <div className="card-body">
        <div className="flex justify-between items-center mb-4">
          <h2 className="card-title text-xl font-bold">
            Aptapace Innovative Technologies PVT LTD
          </h2>

          {/* Toggle Switch */}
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
          <p className="font-semibold">Venu Gopal Reddy</p>
          <p>Manager</p>
          <p>Venug@kumar.com</p>
          <p className="mt-2 font-semibold">Address:</p>
          <p>Flat #1/2, Praghavendra Colony</p>
          <p>Kondapur</p>
          <p>Hyderabad 500084</p>
          <p>Telangana</p>
        </div>

        <div className="flex flex-col space-y-2 text-sm">
          <p>
            Depreciation: <a href="#" className="link link-primary">View</a>
          </p>
          <p>
            Staff (20): <a href="/client/staff" className="link link-primary">View</a>
          </p>
          <p>
            Locations (3): <a href="/client/locations" className="link link-primary">View</a>
          </p>
        </div>
      </div>
    </div>
    <NewProjectsRequests/>
    <ApprovalPendingProjects/>
    <AllClientProjects/>
    </>

  );
};

export default ClientView;
