import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaUserCircle, FaBars } from 'react-icons/fa';

const navItems = [
  { label: 'Book Now', href: '/traveler/book-now' },
  { label: 'My Bookings', href: '/traveler/my-bookings' },
  { label: 'Schedule Trip', href: '/traveler/schedule-trip' },
  { label: 'Payment Methods', href: '/traveler/payment-methods' },
  { label: 'Support', href: '/traveler/support' },
];

export default function TravelerNav() {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <nav className="sticky top-0 w-full px-6 py-4 flex justify-between items-center backdrop-blur-md bg-white/10 shadow-lg z-20">
      <Link to="/dashboard/traveler" className="text-2xl font-extrabold tracking-widest bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
        GATS
      </Link>
      <ul className="hidden md:flex gap-6 items-center">
        {navItems.map((item) => (
          <li key={item.label}>
            <Link
              to={item.href}
              className="px-3 py-2 rounded-md transition-colors duration-300 font-medium text-white hover:bg-white/20 focus:bg-white/20 focus:ring-2 focus:ring-cyan-400"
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
                  state={{ theme: 'traveler' }}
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
