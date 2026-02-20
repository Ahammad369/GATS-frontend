import React from 'react';
import DriverNav from '../../nav-bars/DriverNav';
import { FaCar, FaRoute, FaDollarSign } from 'react-icons/fa';

export default function DriverDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-900 via-orange-900 to-red-900 text-white">
      <DriverNav />

      {/* Main Content */}
      <div className="p-8">
        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Driver Dashboard
        </h1>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-lg border border-white/20">
            <div className="flex items-center gap-4">
              <FaCar className="text-3xl text-yellow-400" />
              <div>
                <h3 className="text-xl font-semibold">Trip Requests</h3>
                <p className="text-2xl font-bold">5</p>
                <p className="text-sm text-gray-300">Pending</p>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-lg border border-white/20">
            <div className="flex items-center gap-4">
              <FaRoute className="text-3xl text-orange-400" />
              <div>
                <h3 className="text-xl font-semibold">Completed Trips</h3>
                <p className="text-2xl font-bold">42</p>
                <p className="text-sm text-gray-300">This month</p>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-lg border border-white/20">
            <div className="flex items-center gap-4">
              <FaDollarSign className="text-3xl text-green-400" />
              <div>
                <h3 className="text-xl font-semibold">Earnings</h3>
                <p className="text-2xl font-bold">$2,450</p>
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
              <FaCar className="text-yellow-400" />
              <div>
                <p className="font-semibold">Trip to Airport completed</p>
                <p className="text-sm text-gray-300">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg">
              <FaRoute className="text-orange-400" />
              <div>
                <p className="font-semibold">New trip request received</p>
                <p className="text-sm text-gray-300">4 hours ago</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg">
              <FaDollarSign className="text-green-400" />
              <div>
                <p className="font-semibold">Payment received for trip #1234</p>
                <p className="text-sm text-gray-300">1 day ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
