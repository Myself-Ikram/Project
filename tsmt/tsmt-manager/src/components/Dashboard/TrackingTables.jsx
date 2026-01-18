import React from "react";

const DashboardTables = () => {
  const assignments = [
    { id: "TSMT32", company: "Motor Ltd", type: "Inventory", items: 45, location: "Delhi" },
    { id: "TSMT34", company: "Motor Ltd", type: "Asset", items: 45, location: "Mumbai" },
    { id: "TSMT34", company: "Motor Ltd", type: "Inventory", items: 45, location: "Banglore" },
  ];

  const approvals = [
    { id: "TMST23", auditor: "Priya", client: "ABC Motor", item: "Honda city" },
    { id: "TMST23", auditor: "Uma", client: "Tech Solution", item: "Honda city" },
    { id: "TMST23", auditor: "Arun", client: "Tech Solution", item: "Honda city" },
  ];

  return (
    <div className="flex flex-wrap gap-6 p-4">
      {/* Project Pending Assignment */}
      <div
        className="rounded-lg shadow p-5 w-full md:w-[600px]"
        style={{ backgroundColor: "#FFF28F" }}
      >
        <h2 className="text-lg font-bold">Project pending Assignment</h2>
        <p className="text-sm text-gray-700 mb-3">
          Assign projects to available by location and specialization
        </p>
        <div className="overflow-x-auto">
          <table className="table text-sm w-full">
            <thead>
              <tr className="font-semibold">
                <th>ID</th>
                <th>Company name</th>
                <th>Type</th>
                <th>Items</th>
                <th>Location</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {assignments.map((item, index) => (
                <tr key={index}>
                  <td>{item.id}</td>
                  <td>{item.company}</td>
                  <td>{item.type}</td>
                  <td>{item.items}</td>
                  <td className="flex items-center gap-1">
                    <span>📍</span> {item.location}
                  </td>
                  <td>
                    <button
                      className="text-white rounded-full px-4 py-1 text-sm font-medium"
                      style={{ backgroundColor: "#007FE6" }}
                    >
                      Assign
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pendings Approval */}
      <div
        className="rounded-lg shadow p-5 w-full md:w-[600px]"
        style={{ backgroundColor: "#E3FF90" }}
      >
        <h2 className="text-lg font-bold">Pendings Approval</h2>
        <p className="text-sm text-gray-700 mb-3">
          Audits awaiting Your review and approval
        </p>
        <div className="overflow-x-auto">
          <table className="table text-sm w-full">
            <thead>
              <tr className="font-semibold">
                <th>ID</th>
                <th>Auditor</th>
                <th>Client</th>
                <th>Item</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {approvals.map((item, index) => (
                <tr key={index}>
                  <td>{item.id}</td>
                  <td>{item.auditor}</td>
                  <td>{item.client}</td>
                  <td>{item.item}</td>
                  <td className="flex gap-2">
                    <button
                      className="flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium"
                      style={{ backgroundColor: "#7DDA58", color: "white" }}
                    >
                      ✅ Approve
                    </button>
                    <button
                      className="rounded-full px-3 py-1 text-sm font-medium text-white"
                      style={{ backgroundColor: "#000000" }}
                    >
                      Send Back
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DashboardTables;
