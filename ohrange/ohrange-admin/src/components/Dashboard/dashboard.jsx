import React from 'react';
import { FaShoppingCart, FaUsers, FaStore, FaChartLine, FaCalendarDay, FaUserShield, FaMotorcycle } from 'react-icons/fa';
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const GroceryDashboard = () => {
  // Sample data - replace with your actual data
  const dashboardData = {
    totalOrders: 1245,
    totalVendors: 86,
    totalUsers: 3420,
    todaysOrders: 48,
    todaysRevenue: 2860,
    weeklyTrend: 12.5, // percentage
    
    // New metrics
    totalAdmins: 8,
    totalDeliveryPartners: 42,
    adminPercentage: 0.2, // 0.2% of total users are admins
    deliveryPartnerPercentage: 1.2, // 1.2% of total users are delivery partners
    todaysAdminActivity: 75, // percentage of admin tasks completed today
    todaysDeliveryCompletion: 92, // percentage of deliveries completed today
  };

  const weeklyData = [
    { day: 'Mon', orders: 35 },
    { day: 'Tue', orders: 45 },
    { day: 'Wed', orders: 28 },
    { day: 'Thu', orders: 52 },
    { day: 'Fri', orders: 64 },
    { day: 'Sat', orders: 89 },
    { day: 'Sun', orders: 72 },
  ];

  const adminDeliveryData = [
    { name: 'Admin Amount', value: dashboardData.totalAdmins },
    { name: 'Orders Amount', value: dashboardData.totalDeliveryPartners },
  ];

  const COLORS = ['#0088FE', '#00C49F'];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-800 mb-8"> Dashboard</h1>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Orders */}
          <div className="stats bg-white shadow-md hover:shadow-lg transition-shadow">
            <div className="stat">
              <div className="stat-figure text-primary">
                <FaShoppingCart className="text-3xl" />
              </div>
              <div className="stat-title">Total Orders</div>
              <div className="stat-value text-primary">{dashboardData.totalOrders}</div>
              <div className="stat-desc">All-time orders</div>
            </div>
          </div>
          
          {/* Total Vendors */}
          <div className="stats bg-white shadow-md hover:shadow-lg transition-shadow">
            <div className="stat">
              <div className="stat-figure text-secondary">
                <FaStore className="text-3xl" />
              </div>
              <div className="stat-title">Total Vendors</div>
              <div className="stat-value text-secondary">{dashboardData.totalVendors}</div>
              <div className="stat-desc">Active vendors</div>
            </div>
          </div>
          
          {/* Total Users */}
          <div className="stats bg-white shadow-md hover:shadow-lg transition-shadow">
            <div className="stat">
              <div className="stat-figure text-accent">
                <FaUsers className="text-3xl" />
              </div>
              <div className="stat-title">Total Users</div>
              <div className="stat-value text-accent">{dashboardData.totalUsers}</div>
              <div className="stat-desc">Registered customers</div>
            </div>
          </div>
          
          {/* Today's Orders */}
          <div className="stats bg-white shadow-md hover:shadow-lg transition-shadow">
            <div className="stat">
              <div className="stat-figure text-info">
                <FaCalendarDay className="text-3xl" />
              </div>
              <div className="stat-title">Today's Orders</div>
              <div className="stat-value text-info">{dashboardData.todaysOrders}</div>
              <div className="stat-desc flex items-center">
                <span className="mr-1">Revenue: ${dashboardData.todaysRevenue}</span>
                {dashboardData.weeklyTrend > 0 ? (
                  <FiTrendingUp className="text-green-500" />
                ) : (
                  <FiTrendingDown className="text-red-500" />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Admin and Delivery Partner Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">

          {/* Total Delivery Partners */}
          <div className="stats bg-white shadow-md hover:shadow-lg transition-shadow">
            <div className="stat">
              <div className="stat-figure text-orange-500">
                <FaMotorcycle className="text-3xl" />
              </div>
              <div className="stat-title">Delivery Partners</div>
              <div className="stat-value text-orange-500">{dashboardData.totalDeliveryPartners}</div>
              <div className="stat-desc">{dashboardData.deliveryPartnerPercentage}% of total users</div>
            </div>
          </div>


          {/* Today's Delivery Completion */}
          <div className="stats bg-white shadow-md hover:shadow-lg transition-shadow">
            <div className="stat">
              <div className="stat-figure text-green-500">
                <FaMotorcycle className="text-3xl" />
              </div>
              <div className="stat-title">Delivery Completion</div>
              <div className="stat-value text-green-500">{dashboardData.todaysDeliveryCompletion}%</div>
              <div className="stat-desc">Deliveries completed today</div>
            </div>
          </div>
        </div>
        
        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Weekly Orders Chart */}
          <div className="bg-white p-6 rounded-lg shadow-md lg:col-span-2">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <FaChartLine className="mr-2 text-blue-500" />
              Weekly Orders Trend
            </h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="orders" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Admin/Delivery Partner Distribution */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4 flex items-center">
              <FaUsers className="mr-2 text-blue-500" />
              Team Distribution
            </h2>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={adminDeliveryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  >
                    {adminDeliveryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center mt-4 space-x-4">
              <div className="flex items-center">
                <div className="w-4 h-4 bg-blue-500 rounded-full mr-2"></div>
                <span>Admin Amount</span>
              </div>
              <div className="flex items-center">
                <div className="w-4 h-4 bg-teal-400 rounded-full mr-2"></div>
                <span>Orders Amount</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default GroceryDashboard;