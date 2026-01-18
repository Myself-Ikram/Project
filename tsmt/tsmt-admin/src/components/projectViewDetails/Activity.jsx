import React from 'react';
import { FiCalendar } from 'react-icons/fi';

const activities = [
  {
    title: 'Audit Completed for 5 vehicles',
    user: 'Amit Patel',
    date: '2025-06-10',
  },
  {
    title: 'Project Assigned manager',
    user: 'Super Admin',
    date: '2025-06-10',
  },
  {
    title: 'Project Submitted by client',
    user: 'Rajesh Kumar',
    date: '2025-06-10',
  },
];

const RecentActivity = () => {
  return (
    <div className="bg-white p-6 rounded-lg space-y-4 ">
      <div>
        <h3 className="text-base font-semibold">Recent Activity</h3>
        <p className="text-sm text-gray-500">Timeline of project activities and vehicles</p>
      </div>

      <ul className="space-y-4">
        {activities.map((activity, index) => (
          <li key={index} className="flex items-start gap-3">
            <div className="bg-blue-100 text-blue-500 p-2 rounded-full">
              <FiCalendar className="w-5 h-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">{activity.title}</p>
              <p className="text-sm text-gray-500">
                {activity.user} &nbsp;·&nbsp; {activity.date}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RecentActivity;
