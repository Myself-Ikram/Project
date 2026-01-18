import React from 'react';

const auditors = [
  { name: 'Amit Patel', location: 'Gurgaon', assigned: 15, completed: 12 },
  { name: 'Amit Patel', location: 'Gurgaon', assigned: 15, completed: 10 },
  { name: 'Amit Patel', location: 'Gurgaon', assigned: 15, completed: 13 },
];

const AuditorsTable = () => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm">
      <h3 className="text-base font-semibold mb-1">Assigned Auditors</h3>
      <p className="text-sm text-gray-500 mb-4">
        View auditors assignments and progress
      </p>

      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead className="text-sm text-gray-600">
            <tr>
              <th>Auditors name</th>
              <th>Location</th>
              <th>Assigned Items</th>
              <th>Completed</th>
              <th>Progress</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {auditors.map((auditor, index) => {
              const percent = Math.round((auditor.completed / auditor.assigned) * 100);

              return (
                <tr key={index} className="text-sm">
                  <td>{auditor.name}</td>
                  <td>{auditor.location}</td>
                  <td>{auditor.assigned}</td>
                  <td>{auditor.completed}</td>
                  <td className="w-52">
                    <div className="flex items-center gap-2">
                      <progress
                        className="progress progress-primary w-full h-2"
                        value={percent}
                        max="100"
                      />
                      <span className="text-xs text-gray-700">{percent}%</span>
                    </div>
                  </td>
                  <td>
                    <span className="badge badge-outline badge-info text-xs px-3 py-1 rounded-full">
                      In Progress
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AuditorsTable;
