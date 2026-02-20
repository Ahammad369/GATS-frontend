import React from 'react';
import TravelerNav from '../../nav-bars/TravelerNav';
import { FaPlane, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';

export default function TravelerDashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white">
      <TravelerNav />

      {/* Main Content */}
      <div className="p-8">
        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Traveler Dashboard
        </h1>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-lg border border-white/20">
            <div className="flex items-center gap-4">
              <FaPlane className="text-3xl text-cyan-400" />
              <div>
                <h3 className="text-xl font-semibold">Total Trips</h3>
                <p className="text-2xl font-bold">24</p>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-lg border border-white/20">
            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-3xl text-green-400" />
              <div>
                <h3 className="text-xl font-semibold">Places Visited</h3>
                <p className="text-2xl font-bold">18</p>
              </div>
            </div>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-lg border border-white/20">
            <div className="flex items-center gap-4">
              <FaCalendarAlt className="text-3xl text-purple-400" />
              <div>
                <h3 className="text-xl font-semibold">Upcoming Trips</h3>
                <p className="text-2xl font-bold">3</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white/10 backdrop-blur-md rounded-xl p-6 shadow-lg border border-white/20">
          <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg">
              <FaPlane className="text-cyan-400" />
              <div>
                <p className="font-semibold">Flight to Paris booked</p>
                <p className="text-sm text-gray-300">2 days ago</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg">
              <FaMapMarkerAlt className="text-green-400" />
              <div>
                <p className="font-semibold">Hotel in Rome confirmed</p>
                <p className="text-sm text-gray-300">1 week ago</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg">
              <FaCalendarAlt className="text-purple-400" />
              <div>
                <p className="font-semibold">Trip to Tokyo scheduled</p>
                <p className="text-sm text-gray-300">2 weeks ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
