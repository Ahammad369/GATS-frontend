

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaChevronDown, FaBars, FaTimes, FaUserCircle } from 'react-icons/fa';

const navItems = [
  {
    label: 'Home',
    href: '#',
  },
  {
    label: 'Destinations',
    submenu: [
      { label: 'Europe', href: '#' },
      { label: 'Asia', href: '#' },
      { label: 'America', href: '#' },
      { label: 'Africa', href: '#' },
    ],
  },
  {
    label: 'Services',
    submenu: [
      { label: 'Flight Booking', href: '#' },
      { label: 'Hotel Booking', href: '#' },
      { label: 'Car Rentals', href: '#' },
    ],
  },
  {
    label: 'Register',
    submenu: [
      { label: 'Traveler', href: '/register-traveler' },
      { label: 'Driver/Owner', href: '/register-driver' },
      { label: 'Admin/Agent', href: '/register-admin' },
    ],
  },
  {
    label: 'About',
    href: '#',
  },
  {
    label: 'Contact',
    href: '#',
  },
];


function App() {
  const [openIndex, setOpenIndex] = useState<number | string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState<number | null>(null);
  return (
          <div className="min-h-screen bg-gradient-to-br from-[#0f2027] via-[#2c5364] to-[#232526] text-white flex flex-col relative overflow-hidden">
            {/* Subtle Particle Background */}
            <div className="absolute inset-0">
              <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full opacity-30 animate-ping"></div>
              <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-blue-500 rounded-full opacity-40 animate-pulse"></div>
              <div className="absolute bottom-1/4 left-1/2 w-3 h-3 bg-purple-500 rounded-full opacity-20 animate-bounce"></div>
              <div className="absolute top-1/2 right-1/4 w-1.5 h-1.5 bg-cyan-300 rounded-full opacity-50 animate-ping"></div>
            </div>
            {/* Futuristic NavBar */}
            <nav className="sticky top-0 w-full px-6 py-4 flex justify-between items-center backdrop-blur-md bg-white/10 shadow-lg z-20">
              <div className="text-2xl font-extrabold tracking-widest bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent animate-gradient-x">
                GATS
              </div>
              {/* Hamburger Menu Button for Mobile */}
              <button
                className="md:hidden text-white text-2xl focus:outline-none focus:ring-2 focus:ring-cyan-400 rounded"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <FaTimes /> : <FaBars />}
              </button>
              {/* Desktop Menu */}
              <ul className="hidden md:flex gap-6 items-center">
                {navItems.map((item, idx) => (
                  <li
                    key={item.label}
                    className="relative flex items-center"
                    onMouseEnter={() => setOpenIndex(idx)}
                    onMouseLeave={() => setOpenIndex(null)}
                  >
                    {item.href && !item.submenu ? (
                      <Link
                        to={item.href}
                        className="px-3 py-2 rounded-md transition-colors duration-300 font-medium hover:bg-white/20 focus:bg-white/20 focus:ring-2 focus:ring-cyan-400 cursor-pointer opacity-50 pointer-events-none"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <span
                        className="px-3 py-2 rounded-md font-medium hover:bg-white/20 focus:bg-white/20 focus:ring-2 focus:ring-cyan-400 cursor-pointer flex items-center gap-1 opacity-50 pointer-events-none"
                      >
                        {item.label}
                        {item.submenu && <FaChevronDown className="ml-1 text-xs transition-transform duration-300" style={{ transform: openIndex === idx ? 'rotate(180deg)' : 'rotate(0deg)' }} />}
                      </span>
                    )}
                    {item.submenu && (
                      <ul
                        className={`absolute left-0 top-full mt-1 min-w-[210px] bg-white/20 border border-white/30 text-white rounded-2xl shadow-2xl z-30 backdrop-blur-xl overflow-hidden transition-all duration-300 ${
                          openIndex === idx ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[-10px] pointer-events-none'
                        }`}
                      >
                        {item.submenu.map((sub, i) => (
                          <li key={sub.label}>
                            <Link
                              to={sub.href}
                              className="flex items-center gap-2 px-6 py-3 w-full font-semibold text-base border-b border-white/10 last:border-b-0 hover:bg-white/20 focus:bg-white/20 focus:ring-2 focus:ring-cyan-400 cursor-pointer"
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ))}
                {/* User Profile Icon */}
                <li className="relative">
                  <button
                    className="text-white text-2xl focus:outline-none focus:ring-2 focus:ring-cyan-400 rounded"
                    onClick={() => setOpenIndex(openIndex === 'user' ? null : 'user')}
                    aria-label="User menu"
                  >
                    <FaUserCircle />
                  </button>
                  {openIndex === 'user' && (
                    <ul className="absolute right-0 top-full mt-1 min-w-[150px] bg-white/20 border border-white/30 text-white rounded-2xl shadow-2xl z-30 backdrop-blur-xl overflow-hidden transition-all duration-300">
                      <li>
                        <Link
                          to="/traveler/profile"
                          className="flex items-center gap-2 px-6 py-3 w-full font-semibold text-base hover:bg-white/20 focus:bg-white/20 focus:ring-2 focus:ring-cyan-400 cursor-pointer"
                        >
                          User Info
                        </Link>
                      </li>
                    </ul>
                  )}
                </li>
              </ul>
            </nav>
            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
              <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden" onClick={() => setMobileMenuOpen(false)}>
                <div className="absolute top-0 right-0 w-80 h-full bg-gradient-to-br from-[#0f2027] via-[#2c5364] to-[#232526] shadow-2xl transform transition-transform duration-300 ease-in-out">
                  <div className="p-6">
                    <button
                      className="absolute top-4 right-4 text-white text-2xl focus:outline-none focus:ring-2 focus:ring-cyan-400 rounded"
                      onClick={() => setMobileMenuOpen(false)}
                      aria-label="Close menu"
                    >
                      <FaTimes />
                    </button>
                    <ul className="mt-12 space-y-4">
                      {navItems.map((item, idx) => (
                        <li key={item.label}>
                          {item.href && !item.submenu ? (
                            <Link
                              to={item.href}
                              className="block px-4 py-2 rounded-md font-medium hover:bg-white/20 focus:bg-white/20 focus:ring-2 focus:ring-cyan-400 cursor-pointer"
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {item.label}
                            </Link>
                          ) : (
                            <div>
                              <button
                                className="w-full text-left px-4 py-2 rounded-md font-medium hover:bg-white/20 focus:bg-white/20 focus:ring-2 focus:ring-cyan-400 flex items-center justify-between cursor-pointer"
                                onClick={() => setMobileSubmenuOpen(mobileSubmenuOpen === idx ? null : idx)}
                              >
                                {item.label}
                                <FaChevronDown className={`ml-1 text-xs transition-transform duration-300 ${mobileSubmenuOpen === idx ? 'rotate-180' : 'rotate-0'}`} />
                              </button>
                              {item.submenu && mobileSubmenuOpen === idx && (
                                <ul className="ml-4 mt-2 space-y-2 transition-all duration-300">
                                  {item.submenu.map((sub) => (
                                    <li key={sub.label}>
                                      <Link
                                        to={sub.href}
                                        className="block px-4 py-2 rounded-md font-semibold text-base hover:bg-white/20 focus:bg-white/20 focus:ring-2 focus:ring-cyan-400 cursor-pointer"
                                        onClick={() => setMobileMenuOpen(false)}
                                      >
                                        {sub.label}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
        <div className="flex-1 flex justify-center items-center">
          <div className="relative w-[320px] h-[420px] bg-white/10 rounded-3xl shadow-2xl border border-white/20 backdrop-blur-md flex flex-col items-center justify-center overflow-hidden animate-float">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full blur-2xl opacity-60 animate-pulse"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full blur-2xl opacity-60 animate-pulse"></div>
            <div className="z-10 flex flex-col items-center justify-center">
              <span className="text-7xl">🤖</span>
              <h2 className="text-2xl font-bold mt-4 mb-2 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">AI Chatbot</h2>
              <p className="text-center text-gray-200 px-4 mb-4">Ask me anything about your next trip!</p>
              <button className="px-6 py-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-semibold shadow hover:scale-105 transition-transform duration-200">Start Chat</button>
            </div>
          </div>
        </div>
      {/* Footer */}
      <footer className="w-full py-4 sm:py-6 text-center text-gray-400 text-xs sm:text-sm bg-white/5 mt-auto px-4">
        &copy; {new Date().getFullYear()} GATS Travel Agency. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
