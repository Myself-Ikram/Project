import React, { useEffect, useState } from "react";
import axios from "axios";
import { FiCheckCircle } from "react-icons/fi";
import { useNavigate, useLocation } from "react-router-dom";
import { hosturl } from "../constants/constant"; // Adjust your path

const ProjectApprovalForm = () => {
  const location = useLocation();
  const projectId = location.state?.id;
  const navigate = useNavigate();

  const [project, setProject] = useState(null);
  const [managerId, setManagerId] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [instructions, setInstructions] = useState("");
  const [managers, setManagers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch project data
  useEffect(() => {
    const fetchProject = async () => {
      try {
        const token = localStorage.getItem("token");
        const { data } = await axios.get(
          `${hosturl}/project/specific/${projectId}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setProject(data);
        setStartDate(data.startdate ? data.startdate.slice(0, 10) : "");
        setEndDate(data.enddate ? data.enddate.slice(0, 10) : "");
        setInstructions(data.instructions || "");
      } catch (err) {
        console.error("Fetch project error:", err.response?.data || err.message);
      }
    };

    if (projectId) {
      fetchProject();
    }
  }, [projectId]);

  // Fetch managers
  useEffect(() => {
    const fetchManagers = async () => {
      try {
        const token = localStorage.getItem("token");
        const { data } = await axios.get("https://api.assuraix.com/admin/staff", {
          headers: { Authorization: `Bearer ${token}` },
        });

        // Filter only managers
        const onlyManagers = data.filter((staff) => staff.role === "manager");
        setManagers(onlyManagers);
      } catch (err) {
        console.error("Fetch managers error:", err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchManagers();
  }, []);

  const handleCancel = () => {
    navigate("/dashboard");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.patch(
        `${hosturl}/project/${projectId}`,
        {
          managerId,
          startdate: startDate,
          enddate: endDate,
          instructions,
          isApproved: true,
          projectStatus: "processing",

        },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      navigate("/dashboard");
    } catch (err) {
      console.error("Update failed:", err.response?.data || err.message);
    }
  };

  if (loading) {
    return (
      <div className="text-center py-10 text-gray-500">
        Loading data...
      </div>
    );
  }

  if (!project) {
    return (
      <div className="text-center py-10 text-red-500">
        Project not found or missing ID.
      </div>
    );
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
          <div>
            <strong className="block mb-1">Client:</strong>
            <span>{project.clientId?.name || "N/A"}</span>
          </div>
          <div>
            <strong className="block mb-1">Submitted Date:</strong>
            <span>{project.createdAt ? project.createdAt.slice(0, 10) : "N/A"}</span>
          </div>
          <div>
            <strong className="block mb-1">Total Items:</strong>
            <span>{project.total || "N/A"}</span>
          </div>
          <div>
            <strong className="block mb-1">Project type:</strong>
            <span>{project.type || "N/A"}</span>
          </div>
        </div>
      </div>

      <hr className="my-4" />

      {/* Approval Details */}
      <form onSubmit={handleSubmit}>
        <h2 className="text-lg font-semibold mb-4">Approval Details</h2>

        {/* Assign Manager */}
        <div className="mb-4">
          <label className="block text-sm mb-1 font-medium">Assign Manager</label>
          <select
            className="select select-bordered w-full rounded-md"
            value={managerId}
            onChange={(e) => setManagerId(e.target.value)}
            required
          >
            <option value="" disabled>
              Select a manager
            </option>
            {managers.map((manager) => (
              <option key={manager._id} value={manager._id}>
                {manager.name}
              </option>
            ))}
          </select>
        </div>

        {/* Dates */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm mb-1 font-medium">Start Date</label>
            <input
              type="date"
              className="input input-bordered w-full rounded-md"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="block text-sm mb-1 font-medium">End Date</label>
            <input
              type="date"
              className="input input-bordered w-full rounded-md"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Notes */}
        <div className="mb-6">
          <label className="block text-sm mb-1 font-medium">Notes / Instructions</label>
          <textarea
            className="textarea textarea-bordered w-full rounded-md"
            rows={3}
            placeholder="Any special instruction to Manager"
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4">
          <button
            type="submit"
            className="btn bg-lime-600 text-white hover:bg-lime-700 rounded-full px-6 flex items-center gap-2"
          >
            <FiCheckCircle />
            Approve & Assign
          </button>
          <button
            type="button"
            className="btn bg-gray-300 text-black hover:bg-gray-400 rounded-full px-6"
            onClick={handleCancel}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProjectApprovalForm;
