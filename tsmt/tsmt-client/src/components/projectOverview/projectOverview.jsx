import React from 'react';
import CustomTableD from '../CustomTable/CustomTableD';
import { useNavigate } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';

const ProjectOverview = () => {
    const navigate = useNavigate();

    const project = {
        title: 'Q2 Stock',
        createdBy: 'client admin',
        submittedOn: '23/02/2025',
        inventory: 600,
        approvedByTSMT: true,
        approvedOn: '25/02/2025',
        manager: 'Jhon',
        status: 'In progress',
        audited: 312,
        total: 500,
        completed: 312,
        inProgress: 229,
        rejected: 25,
    };

    const progress = Math.round((project.audited / project.total) * 100);

    return (
        <div className="p-6 bg-white dark:bg-white min-h-screen">
            <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-3">
                    <FiArrowLeft
                        className="text-2xl text-gray-800 cursor-pointer"
                        onClick={() => navigate(-1)}
                    />
                    <h2 className="text-xl font-semibold text-gray-800">{project.title}</h2>
                </div>
                <button className="bg-blue-500 text-white px-4 py-2 rounded-full shadow hover:bg-blue-600 text-sm">
                    ⬇ Download
                </button>
            </div>

            <div className="bg-white dark:bg-white shadow-lg rounded-lg p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-800">
                    <div>
                        <span className="font-medium text-gray-800">Created by:</span><br />
                        <span className="text-gray-800">{project.createdBy}</span>
                    </div>
                    <div>
                        <span className="font-medium text-gray-800">Submitted on:</span><br />
                        <span className="text-blue-600 underline cursor-pointer">{project.submittedOn}</span>
                    </div>
                    <div>
                        <span className="font-medium text-gray-800">Inventory:</span><br />
                        <span className="text-gray-800">{project.inventory}</span>
                    </div>
                    <div>
                        <span className="font-medium text-gray-800">Approved by TSMT:</span><br />
                        <span className="text-green-600 flex items-center gap-1">
                            ✅ Yes <span className="text-black">( {project.approvedOn} )</span>
                        </span>
                    </div>
                    <div>
                        <span className="font-medium text-gray-800">Assigned Manager:</span><br />
                        <span className="text-gray-800">{project.manager}</span>
                    </div>
                    <div>
                        <span className="font-medium text-gray-800">Project status:</span><br />
                        <span className="text-blue-600">🔘 {project.status}</span>
                    </div>
                    <div>
                        <span className="font-medium text-gray-800">Vehicles Audited:</span><br />
                        <span className="text-gray-800">{project.audited}/{project.total}</span>
                    </div>
                </div>

                <div className="mt-6">
                    <h3 className="font-semibold mb-1 text-gray-800">Progress Overview</h3>
                    <div className="relative h-4 bg-gray-200 rounded-full overflow-hidden">
                        <div
                            className="absolute left-0 top-0 h-full bg-blue-600 rounded-full"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <div className="text-sm text-gray-700 mt-1 text-right">{progress}% ({project.audited}/{project.total})</div>
                </div>

                <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-white">
                    <div className="bg-blue-600 flex items-center justify-center flex-col text-center text-white rounded-xl py-4 shadow">
                        <div className="text-sm mt-1">All</div>
                        <p className="text-lg font-bold border-2 rounded-lg text-center p-3">{project.inventory}</p>
                    </div>
                    <div className="bg-green-600 flex items-center justify-center flex-col text-center text-white rounded-xl py-4 shadow">
                        <div className="text-sm mt-1">Completed</div>
                        <div className="text-lg font-bold border-2 rounded-lg text-center p-3">{project.completed}</div>
                    </div>
                    <div className="bg-orange-600 flex items-center justify-center flex-col text-center text-white rounded-xl py-4 shadow">
                        <div className="text-sm mt-1">In Progress</div>
                        <div className="text-lg font-bold border-2 rounded-lg text-center p-3">{project.inProgress}</div>
                    </div>
                    <div className="bg-red-600 flex items-center justify-center flex-col text-center text-white rounded-xl py-4 shadow">
                        <div className="text-sm mt-1">Rejected</div>
                        <div className="text-lg font-bold border-2 rounded-lg text-center p-3">{project.rejected}</div>
                    </div>
                </div>
            </div>

            <div className="bg-white dark:bg-white rounded-lg shadow-lg mt-8 p-4">
                <CustomTableD
                    title="Team Members"
                    pageLimit={7}
                />
            </div>
            {/* <CustomTableP
                title="User List"
                pageLimit={5}
            /> */}

        </div>
    );
};

export default ProjectOverview;
