import React, { useEffect, useState } from "react";
import axios from "axios";
import { hosturl } from "../constants/constant";

const DashboardCards = () => {
  const [counts, setCounts] = useState(null);
  const [loading, setLoading] = useState(true);

  // Replace this with your actual token or retrieve it from localStorage/context

  useEffect(() => {
    const fetchCounts = async () => {
      const token = localStorage.getItem("token"); // Adjust as necessary
      try {
        const response = await axios.get(
          `${hosturl}/admin/dashboard/counts/find`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setCounts(response.data);
      } catch (error) {
        console.error("Failed to fetch dashboard counts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCounts();
  }, []);

  if (loading) {
    return <div className="p-4">Loading dashboard data...</div>;
  }

  if (!counts) {
    return <div className="p-4 text-red-500">Failed to load dashboard data.</div>;
  }

  // Prepare the data for cards
  const data = [
    { label: "Projects", value: counts.totalProjects, color: "bg-orange-200" },
    { label: "Projects (Completed)", value: counts.completedProjects, color: "bg-yellow-200" },
    { label: "Projects (Pending)", value: counts.pendingProjects, color: "bg-lime-200" },
    { label: "Clients", value: counts.clients, color: "bg-red-200" },
    { label: "Staff (Admin)", value: counts.staff?.admin || 0, color: "bg-lime-300" },
    { label: "Staff (Managers)", value: counts.staff?.manager || 0, color: "bg-yellow-300" },
    { label: "Staff (Auditors)", value: counts.staff?.auditor || 0, color: "bg-orange-300" },
    // { label: "Staff (Superadmin)", value: counts.staff?.superadmin || 0, color: "bg-red-300" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 p-4">
      {data.map((item, index) => (
        <div
          key={index}
          className={`shadow-md ${item.color} text-black rounded-2xl p-5`}
        >
          <h2 className="text-sm font-medium">{item.label}</h2>
          <p className="text-2xl font-bold">{item.value}</p>
        </div>
      ))}
    </div>
  );
};

export default DashboardCards;
