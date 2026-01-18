import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { axiosRequest } from '../../../utlis/axiosConfig';

const Projects = () => {
    const managerId = localStorage.getItem('adminId')
    const navigate = useNavigate();
    const [projects, setProjects] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProjects = async () => {
            try {
                const data = await axiosRequest({ url: `/project/manager/${managerId}` });
                setProjects(data);
            } catch (err) {
                setProjects([]);
            }
            setLoading(false);
        };
        fetchProjects();
    }, []);

    const EmptyState = () => (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
            <p className="text-lg font-medium text-gray-700 mb-4">
                No projects found in your dashboard.
            </p>
        </div>
    );

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <span className="text-gray-500 text-lg">Loading...</span>
            </div>
        );
    }

    return (
        <div className="p-4 sm:p-3 bg-white dark:bg-white min-h-screen">
            <h1 className="text-2xl font-semibold mb-6 sm:text-xl text-gray-800">All Projects</h1>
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

export default Projects;


export const ProjectCard = ({ project }) => {
    const navigate = useNavigate();
    const projectTypeStyles = {
        Inventory: 'bg-amber-700 text-white',
        Assets: 'bg-green-600 text-white',
        vehicles: 'bg-amber-700 text-white',
        assets: 'bg-green-600 text-white',
    };

    // Handle new API fields and fallback for old fields
    const projectName = project.project_name || project.name;
    const projectId = project?._id || projectName;
    const createdOn = project.createdOn || (project.createdAt ? project.createdAt.slice(0, 10) : "-");
    const totalVehicles = project.totalVehicles || project.total || 0;
    const manager = project?.managerId?.name || "-";
    const status = project.projectStatus || project.status || "-";
    const approval = typeof project.isApproved === "boolean"
        ? (project.isApproved ? "Approved" : "Not Approved")
        : (project.approval || "-");

    // NEW: entry fields
    const filledEntries = project.filledEntries || 0;
    const assignedEntries = project.assignedEntries || 0;

    return (
        <div className="border border-blue-400 rounded-xl shadow-md p-4 
                         w-full md:w-[47%] lg:w-[31%] 
                         relative text-sm sm:text-xs bg-white dark:bg-white flex flex-col justify-between">
            <div>
                <span
                    className={`absolute top-3 right-0 text-xs px-2 py-1 ${projectTypeStyles[project.type] || 'bg-gray-400 text-white'}`}
                >
                    {project.type}
                </span>
                <div className="mt-6 mb-2">
                    <h3 className="text-base font-semibold text-gray-800 sm:text-sm">{projectName}</h3>
                </div>
                <div className="text-xs space-y-2 mt-6 text-gray-800">
                    <div className="flex">
                        <div className="w-36 font-semibold">Created on:</div>
                        <div>{createdOn}</div>
                    </div>
                    <div className="flex">
                        <div className="w-36 font-semibold">Total {project?.type}:</div>
                        <div>{totalVehicles}</div>
                    </div>
                    <div className="flex">
                        <div className="w-36 font-semibold">Completed:</div>
                        <div>{filledEntries}/{totalVehicles}</div>
                    </div>
                    <div className="flex">
                        <div className="w-36 font-semibold">Assigned:</div>
                        <div>{assignedEntries}/{totalVehicles}</div>
                    </div>
                    <div className="flex">
                        <div className="w-36 font-semibold">Assigned Manager:</div>
                        <div>{manager}</div>
                    </div>
                    <div className="flex">
                        <div className="w-36 font-semibold">Project Status:</div>
                        <div>{status}</div>
                    </div>
                    <div className="flex">
                        <div className="w-36 font-semibold">TSMT approval:</div>
                        <div>{approval}</div>
                    </div>
                </div>
            </div>

            {/* Container for buttons */}
            <div className="flex justify-end items-center mt-4 space-x-2">
                {/* Inventory/Asset Button */}
                <button
                    onClick={() => {
                        navigate(`/project/${project?.type === 'vehicles' ? 'inventory' : 'asset'}/${projectId}`);
                    }}
                    className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg text-xs font-semibold"
                >
                    {project?.type === 'vehicles' ? "Inventory" : "Asset"}
                </button>

                {/* Project Details Button */}
                <button
                    onClick={() => {
                        navigate(`/project/${projectId}`);
                    }}
                    className="bg-blue-500 hover:bg-blue-600 h-10 w-10 text-white p-2 rounded-full text-sm flex items-center justify-center"
                >
                    ➜
                </button>
            </div>
        </div>
    )
};
