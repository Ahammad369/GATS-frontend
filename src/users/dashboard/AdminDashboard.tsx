import React from 'react';
import AdminNav from '../../components/AdminNav';
import { FaUsers, FaCar, FaChartLine } from 'react-icons/fa';

export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 text-white">
      <AdminNav />

      {/* Main Content */}
      <div className="p-8">
        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Admin Dashboard
        </h1>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-lg border border-white/20">
            <div className="flex items-center gap-4">
              <FaUsers className="text-3xl text-purple-400" />
              <div>
                <h3 className="text-xl font-semibold">Total Passengers</h3>
                <p className="text-2xl font-bold">1,250</p>
                <p className="text-sm text-gray-300">Active users</p>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-lg border border-white/20">
            <div className="flex items-center gap-4">
              <FaCar className="text-3xl text-indigo-400" />
              <div>
                <h3 className="text-xl font-semibold">Registered Drivers</h3>
                <p className="text-2xl font-bold">85</p>
                <p className="text-sm text-gray-300">Verified</p>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-lg border border-white/20">
            <div className="flex items-center gap-4">
              <FaChartLine className="text-3xl text-blue-400" />
              <div>
                <h3 className="text-xl font-semibold">Total Bookings</h3>
                <p className="text-2xl font-bold">3,420</p>
                <p className="text-sm text-gray-300">This month</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-lg border border-white/20">
          <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg">
              <FaUsers className="text-purple-400" />
              <div>
                <p className="font-semibold">New passenger registered</p>
                <p className="text-sm text-gray-300">John Doe - 2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg">
              <FaCar className="text-indigo-400" />
              <div>
                <p className="font-semibold">Driver verification completed</p>
                <p className="text-sm text-gray-300">Ramesh Kumar - 4 hours ago</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg">
              <FaChartLine className="text-blue-400" />
              <div>
                <p className="font-semibold">Monthly report generated</p>
                <p className="text-sm text-gray-300">Revenue: $15,000 - 1 day ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
