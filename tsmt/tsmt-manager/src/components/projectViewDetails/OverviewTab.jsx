import React, { useState } from 'react';
import { FiArrowDownCircle, FiEye } from "react-icons/fi";

// Overview Tab Content separated here
const OverviewTab = ({ progress, setProgress }) => (
  <>
    {/* Info Section */}
    <div className="flex flex-wrap gap-6">
      {/* Client Info */}
      <div className="shadow-md p-4 w-full md:w-[48%] text-sm space-y-2" style={{ backgroundColor: '#007FE640' }}>
        <h3 className="font-semibold text-base mb-2">Client Information</h3>
        {[
          ['Company:', 'ABC motors Ltd'],
          ['Email:', 'Motors@gmail.com'],
          ['Address:', 'Kondapur, Hyderabad'],
          ['Phone number:', '9876543210'],
          ['Contact person:', 'Yash kumar']
        ].map(([label, value], idx) => (
          <div key={idx} className="flex justify-between">
            <span className="font-semibold">{label}</span>
            <span className="text-right">{value}</span>
          </div>
        ))}
      </div>

      {/* Project Info */}
      <div className="shadow-md p-4 w-full md:w-[48%] text-sm space-y-2" style={{ backgroundColor: '#FFA20042' }}>
        <h3 className="font-semibold text-base mb-2">Project Information</h3>
        {[
          ['Project Type:', 'Vehicle Inventory'],
          ['Assigned Date:', '2025/07/28'],
          ['Assigned Manager:', 'Rohith Sharma'],
          ['Phone number:', '7654321890']
        ].map(([label, value], idx) => (
          <div key={idx} className="flex justify-between">
            <span className="font-semibold">{label}</span>
            <span className="text-right">{value}</span>
          </div>
        ))}

        {/* Selectable Progress Bar */}
        <div className="mt-4">
          <div className="flex justify-between items-center mb-1">
            <span className="font-semibold">Progress:</span>
            <span className="text-xs text-gray-700">{progress}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            onChange={(e) => setProgress(e.target.value)}
            className="w-full accent-blue-500"
          />
        </div>
      </div>
    </div>

    {/* Stats */}
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-center text-sm font-semibold mt-6">
      {[
        ['Total Vehicles', '45', 'red-600', 'red-100'],
        ['Total Assets', '0', 'orange-600', 'orange-100'],
        ['Vehicle Audit', '29', 'yellow-600', 'yellow-100'],
        ['Asset Audit', '0', 'green-600', 'green-100'],
        ['Pending Vehicles', '16', 'red-700', 'red-200'],
        ['Pending Asset', '0', 'green-700', 'green-200']
      ].map(([label, value, textColor, bgColor], i) => (
        <div key={i} className={`bg-${bgColor} p-4 rounded-lg`}>
          <p>{label}</p>
          <p className={`text-2xl font-bold text-${textColor}`}>{value}</p>
        </div>
      ))}
    </div>

    {/* Buttons */}
    <div className="flex flex-wrap gap-4 mt-4">
      <button className="bg-blue-500 hover:bg-blue-600 text-white text-sm px-4 py-2 rounded-full flex items-center gap-2">
        <FiArrowDownCircle />
        Download Report
      </button>
      <button className="bg-blue-100 hover:bg-blue-200 text-blue-600 text-sm px-4 py-2 rounded-full flex items-center gap-2">
        <FiEye />
        View all items
      </button>
    </div>
  </>
);
export default OverviewTab;