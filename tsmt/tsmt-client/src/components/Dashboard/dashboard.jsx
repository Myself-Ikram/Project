import React, { useState, useEffect } from 'react';
import {
  FaPlusCircle,
  FaCalculator,
  FaFileAlt,
} from 'react-icons/fa';
import { InputForm, ServiceModal } from '../AuditServices/AuditServices';
import { Link } from 'react-router-dom';
import { axiosRequest } from '../../utlis/axiosConfig';
import { ProjectCard } from '../projects/Projects';

const Dashboard = () => {
  const userName = localStorage.getItem('name')
  const adminType = localStorage.getItem('role')

  // const userName = "Rajashekar";
  const [dashboardData, setDashboardData] = useState({
    projects: 0,
    inventory: 0,
    assets: 0,
    staff: 0,
  });
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await axiosRequest({ url: "/project" });
        setProjects(data?.reverse());
      } catch (err) {
        setProjects([]);
      }
      setLoading(false);
    };
    const fetchValues = async () => {
      try {
        const clientId = localStorage.getItem("clientId"); // 👈 get clientId from localStorage

        if (!clientId) {
          console.error("No clientId found in localStorage");
          setLoading(false);
          return;
        }

        const data = await axiosRequest({
          url: `/client/dashboard/counts/${clientId}`,
          method: "GET",
        });

        setDashboardData({
          totalProjects: data.totalProjects,
          vehicleProjects: data.vehicleProjects,
          assetProjects: data.assetProjects,
          totalStaff: data.totalStaff,
        });
      } catch (err) {
        console.error("Error fetching dashboard counts:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchValues()
    fetchProjects();
  }, []);
  const [modalType, setModalType] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState("");
  const [modalSuccess, setModalSuccess] = useState("");
  const [modalForm, setModalForm] = useState({
    Name: "",
    "Number of cars": "",
    "Number of Assets": "",
    "Number of Places": "",
  });

  const openModal = (type) => {
    setModalType(type);
    setModalForm({
      Name: "",
      "Number of cars": "",
      "Number of Assets": "",
      "Number of Places": "",
    });
    setModalError("");
    setModalSuccess("");
  };
  const closeModal = () => setModalType(null);

  // Modal submit handler
  const handleModalSubmit = async (e) => {
    e.preventDefault();
    setModalLoading(true);
    setModalError("");
    setModalSuccess("");
    try {
      let payload = {
        name: modalForm.Name,
        total: modalType === "inventory" ? modalForm["Number of cars"] : modalForm["Number of Assets"],
        totalPlaces: modalForm["Number of Places"],
        type: modalType === "inventory" ? "vehicles" : "assets",
      };
      await axiosRequest({
        url: "/project",
        method: "POST",
        data: payload,
      });
      setModalSuccess("Project created successfully!");
      setTimeout(() => {
        closeModal();
      }, 1200);
    } catch (err) {
      setModalError("Failed to create project. Please try again.");
    }
    setModalLoading(false);
  };

  return (
    <div className="min-h-screen bg-white p-4 sm:p-6 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-center sm:justify-between mb-4">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-800 mb-2 sm:mb-0">
            Welcome, {userName}!
          </h1>
          {adminType === 'client' && <Link to="/services" className="bg-white text-black border border-black rounded-lg px-4 py-1.5 text-sm font-medium shadow hover:bg-gray-100 transition">
            Request Service
          </Link>}
        </div>

        {/* Action Buttons */}
        {adminType === "client" && <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
          <button onClick={() => openModal('inventory')} className=" border bg-blue-50 text-blue-600 rounded-lg p-2 flex gap-3 shadow hover:shadow-md transition">
            <FaPlusCircle className="text-lg mb-1" size={35} />
            <div className='flex flex-col text-start'>
              <span className="font-medium text-base">Create Project</span>
              <span className="text-xs text-gray-500">Vehicle Inventory</span>
            </div>
          </button>

          <button onClick={() => openModal('asset')} className=" border bg-green-50 text-green-600 rounded-lg p-3 flex gap-3  shadow hover:shadow-md transition">
            <FaPlusCircle className="text-lg mb-1" size={35} />
            <div className='flex flex-col text-start'>
              <span className="font-medium text-base">Create Project</span>
              <span className="text-xs text-gray-500">Asset Audit</span>
            </div>
          </button>

          <button onClick={() => openModal('depreciation')} className="border bg-purple-50 text-purple-600 rounded-lg p-3 flex gap-3  shadow hover:shadow-md transition">
            <FaCalculator className="text-lg mb-1" size={35} />
            <div className='flex flex-col text-start'>
              <span className="font-medium text-base">Depreciation</span>
              <span className="text-xs text-gray-500">Apply & Calculate</span>
            </div>
          </button>

          <button className="border bg-orange-50 text-orange-600 rounded-lg p-3 flex gap-3  shadow hover:shadow-md transition">
            <FaFileAlt className="text-lg mb-1" size={35} />
            <div className='flex flex-col text-start'>
              <span className="font-medium text-base">Reports</span>
              <span className="text-xs text-gray-500">Download Reports</span>
            </div>
          </button>
        </div>
        }
        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <div className="bg-red-200 text-red-800 rounded-lg shadow p-4 flex flex-col items-center ">
            <span className="text-sm font-medium mb-1">Projects</span>
            <span className="text-3xl font-bold">{dashboardData.totalProjects}</span>
          </div>
          <div className="bg-orange-200 text-orange-800 rounded-lg shadow p-4 flex flex-col items-center">
            <span className="text-sm font-medium mb-1">Inventory</span>
            <span className="text-3xl font-bold">{dashboardData.vehicleProjects}</span>
          </div>
          <div className="bg-yellow-200 text-yellow-800 rounded-lg shadow p-4 flex flex-col items-center">
            <span className="text-sm font-medium mb-1">Assets</span>
            <span className="text-3xl font-bold">{dashboardData.assetProjects}</span>
          </div>
          <div className="bg-lime-200 text-lime-800 rounded-lg shadow p-4 flex flex-col items-center">
            <span className="text-sm font-medium mb-1">Staff</span>
            <span className="text-3xl font-bold">{dashboardData.totalStaff}</span>
          </div>
        </div>

        {/* Projects Section */}
        <div className="mt-4">
          <div className='flex justify-between items-center mb-5 '>
            <h2 className="text-base font-semibold text-gray-800 mb-1">Projects</h2>
            <Link className=' text-blue-500 text-sm' to={'/projects'} >See all</Link>
          </div>
          <div className="flex flex-wrap gap-4 sm:gap-3 justify-start">
            {projects?.length > 0 ? projects?.slice(0, 3)?.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))
              :
              <p className="text-sm text-gray-600">
                No projects found in your dashboard. Add your first project and get started.
              </p>
            }
          </div>
        </div>
      </div>
      {/* MODALS */}
      {(modalType === 'inventory' || modalType === 'asset') && (
        <ServiceModal title={modalType === 'inventory' ? "Inventory Audit Services" : "Assets Audit Services"} onClose={closeModal}>
          <form onSubmit={handleModalSubmit} className="space-y-4">
            <div>
              <label className="block mb-1 font-medium">Name</label>
              <input
                type="text"
                className="input input-bordered w-full"
                value={modalForm.Name}
                onChange={e => setModalForm(f => ({ ...f, Name: e.target.value }))}
                required
              />
            </div>
            {modalType === "inventory" ? (
              <div>
                <label className="block mb-1 font-medium">Number of cars</label>
                <input
                  type="number"
                  className="input input-bordered w-full"
                  value={modalForm["Number of cars"]}
                  onChange={e => setModalForm(f => ({ ...f, "Number of cars": e.target.value }))}
                  required
                />
              </div>
            ) : (
              <div>
                <label className="block mb-1 font-medium">Number of Assets</label>
                <input
                  type="number"
                  className="input input-bordered w-full"
                  value={modalForm["Number of Assets"]}
                  onChange={e => setModalForm(f => ({ ...f, "Number of Assets": e.target.value }))}
                  required
                />
              </div>
            )}
            <div>
              <label className="block mb-1 font-medium">Number of Places</label>
              <input
                type="number"
                className="input input-bordered w-full"
                value={modalForm["Number of Places"]}
                onChange={e => setModalForm(f => ({ ...f, "Number of Places": e.target.value }))}
                required
              />
            </div>
            {modalError && <div className="text-red-600">{modalError}</div>}
            {modalSuccess && <div className="text-green-600">{modalSuccess}</div>}
            <button
              type="submit"
              className="btn bg-blue-600 text-white w-full mt-2"
              disabled={modalLoading}
            >
              {modalLoading ? "Submitting..." : "Submit"}
            </button>
          </form>
        </ServiceModal>
      )}

      {modalType === 'depreciation' && (
        <ServiceModal title="Coming Soon" onClose={closeModal}>
          <p className="text-center text-gray-600">This feature is coming soon.</p>
        </ServiceModal>
      )}
    </div>
  );
};

export default Dashboard;
