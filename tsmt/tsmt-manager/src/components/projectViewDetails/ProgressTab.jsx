import React from 'react';

const AuditProgress = () => {
  const overallProgress = 65;
  const vehicleCompleted = 29;
  const totalVehicles = 45;

  return (
    <div className="space-y-6 p-4 rounded-lg bg-white">
      <div>
        <h3 className="text-base font-semibold">Audit Progress</h3>
        <p className="text-sm text-gray-500">Track the completion status of audit items</p>
      </div>

      {/* Overall Progress */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm font-medium">
          <span>Overall Progress</span>
          <span>{overallProgress}%</span>
        </div>
        <progress
          className="progress progress-primary w-full h-3"
          value={overallProgress}
          max="100"
        ></progress>
      </div>

      {/* Vehicle Audit Progress */}
      <div className="space-y-2">
        <div className="text-sm font-semibold">Vehicle Audit Progress</div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>Completed</span>
          <span>{vehicleCompleted}/{totalVehicles}</span>
        </div>
        <progress
          className="progress progress-info h-3 "
          value={vehicleCompleted}
          max={totalVehicles}
        ></progress>
      </div>

      {/* Asset Audit Progress */}
      <div className="space-y-2">
        <div className="text-sm font-semibold">Asset Audit Progress</div>
        <div className="flex justify-between text-sm text-gray-600">
          <span>Completed</span>
          <span>N/A (No asset in this project)</span>
        </div>
        <progress className="progress w-full h-3 bg-gray-200" value="0" max="100"></progress>
      </div>
    </div>
  );
};

export default AuditProgress;
