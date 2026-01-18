import React from 'react';
import DashboardCards from './DashboardCards';
import PendingClientRequest from './PendingClientRequests';
import DashboardTables from './TrackingTables';

const GroceryDashboard = () => {


  return (
    <div>
      <DashboardCards/>
      <PendingClientRequest/>
      <DashboardTables/>
    </div>
 
  );
};

export default GroceryDashboard;