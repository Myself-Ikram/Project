import React, { useState } from 'react';
import OverviewTab from './OverviewTab';
import AuditProgress from './ProgressTab';
import AuditorsTable from './Auditors';
import RecentActivity from './Activity';



const ProjectOverview = () => {
  const [progress, setProgress] = useState(65);
  const [selectedTab, setSelectedTab] = useState('Overview');

  return (
    <div className="p-6 space-y-6 bg-white rounded-lg">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">View Project</h2>
        <div className="flex gap-2">
          <span className="bg-blue-500 text-white text-xs px-3 py-1 rounded-full">Q2 Stock</span>
          <span className="bg-green-500 text-white text-xs px-3 py-1 rounded-full">In progress</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex justify-center mt-5">
        <div
          className="flex w-full max-w-[900px] border-b border-gray-200 rounded-lg px-4 py-2 bg-[#DCE9FF]"
        >
          {['Overview', 'Progress', 'Auditors', 'Activity'].map((tab, i) => (
            <button
              key={i}
              onClick={() => setSelectedTab(tab)}
              className={`flex-1 text-sm font-medium py-2 rounded-md text-center transition-all duration-150 mx-1 ${
                selectedTab === tab
                  ? 'bg-white text-blue-600 shadow'
                  : 'text-gray-600 hover:text-blue-500'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div>
        {selectedTab === 'Overview' && <OverviewTab progress={progress} setProgress={setProgress} />}
        {selectedTab === 'Progress' && <AuditProgress />}
        {selectedTab === 'Auditors' && <AuditorsTable />}
        {selectedTab === 'Activity' && <RecentActivity />}
      </div>
    </div>
  );
};

export default ProjectOverview;
