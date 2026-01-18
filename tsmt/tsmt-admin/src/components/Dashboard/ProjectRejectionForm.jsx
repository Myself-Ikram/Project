import React, { useEffect } from "react";
import { FiXCircle } from "react-icons/fi"; // Icons from react-icons
import { useNavigate } from "react-router-dom"; // Import useNavigate for navigation

const ProjectRejectionForm = () => {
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

        {/* Reject Section */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Reject</h2>

        {/* Reason for Rejection */}
        <div className="mb-6">
          <label className="block text-sm mb-1 font-medium">Reason for Rejection</label>
          <textarea
            className="textarea textarea-bordered w-full rounded-md"
            rows="4"
            placeholder="Please provide a detailed reason for Rejecting This Project"
          ></textarea>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button className="btn bg-red-500 text-white hover:bg-red-600 rounded-full px-6">
           <FiXCircle/> Reject Project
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

export default ProjectRejectionForm;
