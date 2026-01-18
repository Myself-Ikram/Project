import React from "react";

const DashboardCards = () => {
  const data = [
    { label: "Total Auditors", value: 12, color: "bg-red-200" },
    { label: "Active Auditors", value: 7, color: "bg-orange-200" },
    { label: "Pending Reviews", value: 23, color: "bg-yellow-200" },
    { label: "Completed Audits", value: 134, color: "bg-lime-200" },
    { label: "Assigned Projects", value: 4, color: "bg-red-200" },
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
