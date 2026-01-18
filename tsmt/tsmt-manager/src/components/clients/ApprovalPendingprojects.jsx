import React,{useState} from 'react';
import { useNavigate } from 'react-router-dom';

export const projects = [

    {
        project_name: "Fleet Tracking System",
        type: "Inventory",
        createdOn: "2023-06-01",
        totalVehicles: 300,
        manager: "Charlie Brown",
        status: "Completed",
        approval: "Approved",
        amount:10000,
         paymentDate:'01-06-2025'
    },
    {
        project_name: "Public Transport Optimization",
        type: "Assets",
        createdOn: "2023-09-10",
        totalVehicles: 200,
        manager: "Diana Prince",
        status: "On Hold",
        approval: "Rejected",
        amount:10000,
        paymentDate:'01-06-2025'
    },
    {
        project_name: "Ride-Sharing Platform",
        type: "Assets",
        createdOn: "2024-01-05",
        totalVehicles: 500,
        manager: "Eve Adams",
        status: "Active",
        approval: "Approved",
        amount:10000,
        paymentDate:'01-06-2025'
    },
];

const ApprovalPendingProjects = () => {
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
            <h1 className="text-2xl font-semibold mb-6 sm:text-xl">Approval Pending Projects</h1>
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

export default ApprovalPendingProjects;

export const ProjectCard = ({ project }) => {
    const navigate = useNavigate();
  const projectTypeStyles = {
    Inventory: 'bg-amber-700 text-white',
    Assets: 'bg-green-600 text-white',
  };

  return (
    <div
      className="border border-blue-400 rounded-xl shadow-md p-4 
                 w-full md:w-[47%] lg:w-[31%] 
                 relative text-sm bg-white"
    >
      {/* Project Type Badge */}
      <span
        className={`absolute top-3 right-0 text-xs px-2 py-1 rounded-l-md ${projectTypeStyles[project.type] || 'bg-gray-400 text-white'}`}
      >
        {project.type}
      </span>

      {/* Project Title */}
      <div className="mt-6 mb-2">
        <h3 className="text-base font-semibold text-gray-800">{project.project_name}</h3>
      </div>

      {/* Project Details */}
      <div className="text-sm text-gray-800 space-y-2 mt-4">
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
        <div className="flex">
          <div className="w-36 font-semibold">Project Cost:</div>
          <div>{project.amount}</div>
        </div>
      </div>

      {/* Payment Status */}
      <div className="text-center mt-6">
        <p className="text-sm font-semibold text-gray-800">Payment status</p>
        <p className="text-xl font-bold " style={{color:'#4FAF00'}}>Yes</p>
      </div>

      {/* Amount Badge */}
      <div className="flex justify-center mt-3">
        <div className="text-white px-4 py-2 rounded-full text-sm font-bold flex items-center space-x-1" style={{backgroundColor:'#4FAF00'}}>
          <span>₹</span>
          <span>{project.amount}</span>
        </div>
      </div>

      {/* Payment Date + Arrow */}
      <div className="flex justify-between items-center mt-4">
        <div className="text-black-600 font-semibold text-sm">
          Date of payment <br />
          <span className="text-base" style={{color:"#4FAF00"}}>{project.paymentDate}</span>
        </div>
        <button className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-full text-sm"
          onClick={() => navigate('/client/project/overview', { state: { project } })}>
          ➜
        </button>
      </div>
    </div>
  );
};
