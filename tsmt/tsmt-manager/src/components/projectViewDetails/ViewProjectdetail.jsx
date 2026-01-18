import React from 'react';
// Correctly import only the necessary components from 'recharts'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const ProjectDetailsPage = () => {
  // --- Data for the Pie Chart ---
  const pieData = [
    { name: 'Completed', value: 40 },
    { name: 'In Progress', value: 30 },
    { name: 'Not Started', value: 10 },
    { name: 'On Hold', value: 13 },
    { name: 'Cancelled', value: 7 },
  ];

  // Colors matching the image provided
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#A9A9A9', '#32CD32'];

  // --- Custom label for displaying percentage inside the pie chart ---
  const renderCustomizedLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
    const RADIAN = Math.PI / 180;
    // Position the label slightly inside the slice
    const radius = innerRadius + (outerRadius - innerRadius) * 0.6;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontWeight="bold">
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  // --- Placeholder data based on the image ---
  const projectStats = {
    startDate: '05/05/2025',
    endDate: '05/06/2025',
    totalCars: 500,
    carsAudited: 482,
    carsPending: 18,
    floorToList: 12,
  };

  const clientInfo = {
    name: 'Client Name',
    companyName: 'Company Name',
    companyType: 'Company Type',
    mobile: 'Mobile',
    mail: 'Mail',
    address: 'Address:',
    locations: 6,
  };

  const auditHistory = [
    {
      auditor: 'Auditor Rahul',
      startDate: '25/05/2025',
      endDate: '05/07/2025',
      list: 'List of Cars / List of Assets'
    }
  ];

  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen font-sans">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Q2 stock</h1>
        <button className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-transform transform hover:scale-105">
          Submit Project
        </button>
      </div>

      {/* Project Overview Card */}
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-cyan-200 flex flex-col md:flex-row gap-8">
        {/* Left Side: Pie Chart */}
        <div className="w-full md:w-1/3 flex items-center justify-center" style={{ height: '250px' }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={renderCustomizedLabel}
                outerRadius={100}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Right Side: Details */}
        <div className="w-full md:w-2/3 text-gray-700">
          <div className="flex justify-between text-sm font-semibold mb-4">
            <span>Audit Start Date : {projectStats.startDate}</span>
            <span>Audit End Date : {projectStats.endDate}</span>
          </div>
          <div className="space-y-2 text-lg">
            <p>Total Cars to Audit : <span className="font-bold text-gray-900">{projectStats.totalCars}</span></p>
            <p>Cars Audited (Completed) : <span className="font-bold text-gray-900">{projectStats.carsAudited}</span></p>
            <p>Cars Pending Audit : <span className="font-bold text-gray-900">{projectStats.carsPending}</span></p>
            <p>Floor to List : <span className="font-bold text-gray-900">{projectStats.floorToList}</span></p>
          </div>
          <hr className="my-6 border-cyan-300" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-md">
            <p>{clientInfo.name}</p>
            <p>{clientInfo.address}</p>
            <p>{clientInfo.companyName}</p>
            <p>Locations ({clientInfo.locations})</p>
            <p>{clientInfo.companyType}</p>
            <p>{clientInfo.mobile}</p>
            <p>{clientInfo.mail}</p>
          </div>
        </div>
      </div>

      {/* Inventory List Section */}
      <h2 className="text-2xl font-bold text-gray-800 mt-10 mb-4">Inventory list</h2>
      <div className="bg-white p-6 rounded-2xl shadow-lg border border-cyan-200 text-center h-48 flex items-center justify-center">
        <p className="text-gray-500 text-xl">All List of Cars / List of Assets</p>
      </div>

      {/* Audit History Timeline */}
      <div className="mt-8">
        {auditHistory.map((item, index) => (
          <div key={index} className="flex">
            <div className="flex flex-col items-center mr-4">
              <div>
                <div className="flex items-center justify-center w-8 h-8 bg-blue-500 rounded-full" />
              </div>
              <div className="w-px h-full bg-gray-300" />
            </div>
            <div className="flex-1 pb-8">
              <div className="bg-white p-6 rounded-2xl shadow-lg border border-cyan-200 -mt-2">
                <div className="text-sm font-semibold text-gray-600 mb-2 flex justify-between">
                  <span>Audit Start Date : {item.startDate}</span>
                  <span>Audit End Date : {item.endDate}</span>
                </div>
                <p className="text-lg font-bold text-gray-800 mb-4">{item.auditor}</p>
                <div className="text-center h-32 flex items-center justify-center">
                  <p className="text-gray-500 text-xl">{item.list}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
        <div className="flex">
          <div className="flex flex-col items-center mr-4">
            <div className="w-px h-4 bg-gray-300" />
            <div>
              <div className="flex items-center justify-center w-8 h-8 border-2 border-dashed border-gray-400 rounded-full" />
            </div>
          </div>
          <div className="flex-1" />
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailsPage;
