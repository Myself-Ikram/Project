import React from 'react';
import { useNavigate } from 'react-router-dom';

export const projects = [
    {
        project_name: "Urban Mobility Solution",
        type: "Assets",
        createdOn: "2023-01-15",
        totalVehicles: 150,
        manager: "Alice Johnson",
        status: "Active",
        approval: "Approved",
    },
    {
        project_name: "Smart Traffic Management",
        type: "Inventory",
        createdOn: "2023-03-20",
        totalVehicles: 80,
        manager: "Bob Williams",
        status: "In Progress",
        approval: "Pending",
    },
    {
        project_name: "Fleet Tracking System",
        type: "Inventory",
        createdOn: "2023-06-01",
        totalVehicles: 300,
        manager: "Charlie Brown",
        status: "Completed",
        approval: "Approved",
    },
    {
        project_name: "Public Transport Optimization",
        type: "Assets",
        createdOn: "2023-09-10",
        totalVehicles: 200,
        manager: "Diana Prince",
        status: "On Hold",
        approval: "Rejected",
    },
    {
        project_name: "Ride-Sharing Platform",
        type: "Assets",
        createdOn: "2024-01-05",
        totalVehicles: 500,
        manager: "Eve Adams",
        status: "Active",
        approval: "Approved",
    },
];

const ProjectsPage = () => {
    const navigate = useNavigate();

    const EmptyState = () => (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <p className="text-lg font-medium text-gray-700 mb-4">
                No projects found in this client.
            </p>
           
        </div>
    );



    return (
        <div className="p-4 sm:p-3">
            <h1 className="text-2xl font-semibold mb-6 sm:text-xl">New Projects Requests</h1>
            {projects.length === 0 ? (
                <EmptyState />
            ) : (
                <div className="flex flex-wrap gap-4 md:justify-start justify-center">
                    {projects.map((project, index) => (
                        <ProjectCard key={index} project={project} />
                    ))}
                </div>
            )}
        </div>
    );
};

export default ProjectsPage;


import { useState } from 'react';

export const ProjectCard = ({ project }) => {
  const projectTypeStyles = {
    Inventory: 'bg-amber-700 text-white',
    Assets: 'bg-green-600 text-white',
  };

  const [amount, setAmount] = useState(project.amount || '');

  return (
    <div
      className="border border-blue-400 rounded-xl shadow-md p-4 
                 w-full md:w-[47%] lg:w-[31%] 
                 relative text-sm sm:text-xs bg-white"
    >
      {/* Type Badge */}
      <span
        className={`absolute top-3 right-0 text-xs px-2 py-1 rounded-l-md ${projectTypeStyles[project.type] || 'bg-gray-400 text-white'}`}
      >
        {project.type}
      </span>

      {/* Title */}
      <div className="mt-6 mb-2">
        <h3 className="text-base font-semibold text-gray-800 sm:text-sm">
          {project?.project_name}
        </h3>
      </div>

      {/* Info Fields */}
      <div className="text-xs space-y-2 mt-6">
        <div className="flex">
          <div className="w-36 font-semibold">Created on:</div>
          <div>{project.createdOn}</div>
        </div>
        <div className="flex">
          <div className="w-36 font-semibold">Total vehicles:</div>
          <div>{project.totalVehicles}</div>
        </div>
        <div className="flex">
          <div className="w-36 font-semibold">Assigned Manager:</div>
          <div>{project.manager}</div>
        </div>
        <div className="flex">
          <div className="w-36 font-semibold">Project Status:</div>
          <div>{project.status}</div>
        </div>
        <div className="flex">
          <div className="w-36 font-semibold">TSMT approval:</div>
          <div>{project.approval}</div>
        </div>
      </div>

      {/* Footer: Amount Input + Send Button */}
      <div className="flex  items-center mt-6 gap-4">
        <div className="flex items-center border border-blue-400 rounded-full px-3 py-1 ml-10 ">
          <span className="text-blue-600 text-lg font-semibold mr-1">₹</span>
          <input
            type="text"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="outline-none w-24 text-center font-semibold text-sm text-black"
          />
        </div>
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-full text-sm">
          Send
        </button>
      </div>
    </div>
  );
};
