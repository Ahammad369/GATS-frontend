import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaUserCircle, FaBars } from 'react-icons/fa';

const navItems = [
  { label: 'Manage Passengers', href: '/admin/manage-passengers' },
  { label: 'Manage Drivers', href: '/admin/manage-drivers' },
  { label: 'Manage Vehicles', href: '/admin/manage-vehicles' },
  { label: 'Bookings Overview', href: '/admin/bookings-overview' },
  { label: 'Reports & Analytics', href: '/admin/reports-analytics' },
  { label: 'Support', href: '/admin/support' },
];

export default function AdminNav() {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="sticky top-0 w-full px-6 py-4 flex justify-between items-center backdrop-blur-md bg-white/10 shadow-lg z-20">
      <Link to="/dashboard/admin" className="text-2xl font-extrabold tracking-widest bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
        GATS
      </Link>
      <ul className="hidden md:flex gap-6 items-center">
        {navItems.map((item) => (
          <li key={item.label}>
            <Link
              to={item.href}
              className="px-3 py-2 rounded-md transition-colors duration-300 font-medium hover:bg-white/20 focus:bg-white/20 focus:ring-2 focus:ring-cyan-400"
            >
              {item.label}
            </Link>
          </li>
        ))}
        {/* User Profile Icon */}
        <li className="relative">
          <button
            className="text-white text-2xl focus:outline-none focus:ring-2 focus:ring-cyan-400 rounded"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            aria-label="User menu"
          >
            <FaUserCircle />
          </button>
          {dropdownOpen && (
            <ul className="absolute right-0 top-full mt-1 min-w-[150px] bg-white/20 border border-white/30 text-white rounded-2xl shadow-2xl z-30 backdrop-blur-xl overflow-hidden transition-all duration-300">
              <li>
                <Link
                  to="/user-info"
                  state={{ theme: 'admin' }}
                  className="flex items-center gap-2 px-6 py-3 w-full font-semibold text-base hover:bg-white/20 focus:bg-white/20 focus:ring-2 focus:ring-cyan-400"
                  onClick={() => setDropdownOpen(false)}
                >
                  User Info
                </Link>
              </li>
            </ul>
          )}
        </li>
      </ul>
      {/* Mobile Menu Button */}
      <button className="md:hidden text-white text-2xl focus:outline-none focus:ring-2 focus:ring-cyan-400 rounded">
        <FaBars />
      </button>
    </nav>
  );
}
