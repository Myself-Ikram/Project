import React, { useEffect } from "react";
import { FiCheckCircle } from "react-icons/fi"; // Icons from react-icons
import { useNavigate } from "react-router-dom"; // Import useNavigate for navigation

const ProjectApprovalForm = () => {

  const navigate = useNavigate();
    const handleCancel = () => {
        navigate("/dashboard");
    }

  return (
    <div className="max-w-4xl mx-auto bg-white p-6 rounded-lg shadow mt-10 mb-5">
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
      {/* Project Details */}
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-2">Project Details</h2>
        <div className="grid grid-cols-2 gap-y-3 text-sm text-gray-700">
          <div >
            <strong className="block mb-1">Client:</strong>
            <span>ABC Motors Ltd</span>
          </div>
          <div>
            <strong className="block mb-1">Submitted Date:</strong>
            <span>2025-06-08</span>
          </div>
          <div>
            <strong className="block mb-1">Total Items:</strong>
            <span>45</span>
          </div>
          <div>
            <strong className="block mb-1">Project type:</strong>
            <span>Vehicle inventory</span>
          </div>
        </div>
      </div>

      <hr className="my-4" />

      {/* Approval Details */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Approval Details</h2>

        {/* Assign Manager */}
        <div className="mb-4">
          <label className="block text-sm mb-1 font-medium">Assign Manager</label>
          <select className="select select-bordered w-full rounded-md">
            <option disabled selected>
              Select a manager
            </option>
            <option>John Doe</option>
            <option>Jane Smith</option>
          </select>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm mb-1 font-medium">Start Date</label>
            <input type="date" className="input input-bordered w-full rounded-md" />
          </div>
          <div>
            <label className="block text-sm mb-1 font-medium">Expiry Date</label>
            <input type="date" className="input input-bordered w-full rounded-md" />
          </div>
        </div>

        {/* Notes */}
        <div className="mb-6">
          <label className="block text-sm mb-1 font-medium">Notes / Instructions</label>
          <textarea
            className="textarea textarea-bordered w-full rounded-md"
            rows="3"
            placeholder="Any special instruction to Manager"
          ></textarea>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button className="btn bg-lime-600 text-white hover:bg-lime-700 rounded-full px-6">
            <FiCheckCircle/>Approve & Assign
          </button>
          <button className="btn bg-gray-300 text-black hover:bg-gray-400 rounded-full px-6"
            onClick={handleCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectApprovalForm;
