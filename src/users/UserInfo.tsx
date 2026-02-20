import React, { useState } from 'react';
import { FaUser, FaFileAlt, FaCreditCard, FaUserEdit, FaEnvelope, FaPhone, FaMapMarkerAlt, FaIdCard, FaFileUpload, FaCreditCard as FaCreditCardAlt, FaCalendarAlt, FaLock, FaUserCircle, FaBars, FaTimes } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';
import TravelerNav from '../nav-bars/TravelerNav';
import DriverNav from '../nav-bars/DriverNav';

export default function UserInfo(): JSX.Element {
  const location = useLocation();
  const theme = location.state?.theme || 'default';
  const [activeMenu, setActiveMenu] = useState('profile');
  const [dropdownOpen, setDropdownOpen] = useState(false);



  const styles = {
    focusRing: theme === 'traveler' ? 'focus:ring-cyan-400' : theme === 'driver' ? 'focus:ring-yellow-400' : 'focus:ring-blue-500',
    button: theme === 'traveler' ? 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600' : theme === 'driver' ? 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600' : 'bg-blue-500 hover:bg-blue-700',
  };

  const menuItems = [
    { id: 'profile', label: 'Profile', icon: FaUser },
    { id: 'documents', label: 'User Documents', icon: FaFileAlt },
    { id: 'payment', label: 'Payment Info', icon: FaCreditCard },
  ];

  const renderForm = () => {
    switch (activeMenu) {
      case 'profile':
        return (
          <div className="space-y-6">
            <h2 className={`text-2xl font-bold mb-4 ${theme === 'default' ? 'text-gray-800' : 'text-white'}`}>Profile Information</h2>
            <form className="space-y-6">
              <div className="relative">
                <label className={`absolute left-3 top-3 transition-all duration-200 ${theme === 'default' ? 'text-gray-500' : 'text-white/70'}`}>
                  <FaUserEdit className="inline mr-2" />
                  Full Name
                </label>
                <input
                  type="text"
                  className={`w-full pt-8 pb-3 px-4 rounded-xl border-2 ${theme === 'default' ? 'border-gray-300 bg-white text-gray-800 focus:border-blue-500' : 'border-white/30 bg-white/10 text-white focus:border-cyan-400'} focus:outline-none focus:ring-4 ${styles.focusRing} transition-all duration-300 placeholder-transparent`}
                  placeholder="Enter your full name"
                />
              </div>
              <div className="relative">
                <label className={`absolute left-3 top-3 transition-all duration-200 ${theme === 'default' ? 'text-gray-500' : 'text-white/70'}`}>
                  <FaEnvelope className="inline mr-2" />
                  Email
                </label>
                <input
                  type="email"
                  className={`w-full pt-8 pb-3 px-4 rounded-xl border-2 ${theme === 'default' ? 'border-gray-300 bg-white text-gray-800 focus:border-blue-500' : 'border-white/30 bg-white/10 text-white focus:border-cyan-400'} focus:outline-none focus:ring-4 ${styles.focusRing} transition-all duration-300 placeholder-transparent`}
                  placeholder="Enter your email"
                />
              </div>
              <div className="relative">
                <label className={`absolute left-3 top-3 transition-all duration-200 ${theme === 'default' ? 'text-gray-500' : 'text-white/70'}`}>
                  <FaPhone className="inline mr-2" />
                  Phone Number
                </label>
                <input
                  type="tel"
                  className={`w-full pt-8 pb-3 px-4 rounded-xl border-2 ${theme === 'default' ? 'border-gray-300 bg-white text-gray-800 focus:border-blue-500' : 'border-white/30 bg-white/10 text-white focus:border-cyan-400'} focus:outline-none focus:ring-4 ${styles.focusRing} transition-all duration-300 placeholder-transparent`}
                  placeholder="Enter your phone number"
                />
              </div>
              <div className="relative">
                <label className={`absolute left-3 top-3 transition-all duration-200 ${theme === 'default' ? 'text-gray-500' : 'text-white/70'}`}>
                  <FaMapMarkerAlt className="inline mr-2" />
                  Address
                </label>
                <textarea
                  className={`w-full pt-8 pb-3 px-4 rounded-xl border-2 ${theme === 'default' ? 'border-gray-300 bg-white text-gray-800 focus:border-blue-500' : 'border-white/30 bg-white/10 text-white focus:border-cyan-400'} focus:outline-none focus:ring-4 ${styles.focusRing} transition-all duration-300 placeholder-transparent resize-none`}
                  rows={2}
                  placeholder="Enter your address"
                />
              </div>
              <button
                type="submit"
                className={`w-full py-4 rounded-xl text-white font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 ${styles.button}`}
              >
                Update Profile
              </button>
            </form>
          </div>
        );
      case 'documents':
        return (
          <div className="space-y-6">
            <h2 className={`text-2xl font-bold mb-4 ${theme === 'default' ? 'text-gray-800' : 'text-white'}`}>User Documents</h2>
            <form className="space-y-4">
              <div>
                <label className={`block mb-2 font-semibold ${theme === 'default' ? 'text-gray-700' : 'text-white/80'}`}>Aadhar Card</label>
                <input
                  type="file"
                  className={`w-full px-4 py-3 rounded-lg border-2 ${theme === 'default' ? 'border-gray-300 bg-white text-gray-800 focus:border-blue-500' : 'border-white/30 bg-white/10 text-white focus:border-cyan-400'} focus:outline-none focus:ring-4 ${styles.focusRing} transition-all duration-300`}
                />
              </div>
              <div>
                <label className={`block mb-2 font-semibold ${theme === 'default' ? 'text-gray-700' : 'text-white/80'}`}>Address Proof</label>
                <input
                  type="file"
                  className={`w-full px-4 py-3 rounded-lg border-2 ${theme === 'default' ? 'border-gray-300 bg-white text-gray-800 focus:border-blue-500' : 'border-white/30 bg-white/10 text-white focus:border-cyan-400'} focus:outline-none focus:ring-4 ${styles.focusRing} transition-all duration-300`}
                />
              </div>
              <div>
                <label className={`block mb-2 font-semibold ${theme === 'default' ? 'text-gray-700' : 'text-white/80'}`}>Driving License (if applicable)</label>
                <input
                  type="file"
                  className={`w-full px-4 py-3 rounded-lg border-2 ${theme === 'default' ? 'border-gray-300 bg-white text-gray-800 focus:border-blue-500' : 'border-white/30 bg-white/10 text-white focus:border-cyan-400'} focus:outline-none focus:ring-4 ${styles.focusRing} transition-all duration-300`}
                />
              </div>
              <button
                type="submit"
                className={`w-full py-4 rounded-xl text-white font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 ${styles.button}`}
              >
                Upload Documents
              </button>
            </form>
          </div>
        );
      case 'payment':
        return (
          <div className="space-y-6">
            <h2 className={`text-2xl font-bold mb-4 ${theme === 'default' ? 'text-gray-800' : 'text-white'}`}>Payment Information</h2>
            <form className="space-y-4">
              <div>
                <label className={`block mb-2 font-semibold ${theme === 'default' ? 'text-gray-700' : 'text-white/80'}`}>Card Number</label>
                <input
                  type="text"
                  className={`w-full px-4 py-3 rounded-lg border-2 ${theme === 'default' ? 'border-gray-300 bg-white text-gray-800 focus:border-blue-500' : 'border-white/30 bg-white/10 text-white focus:border-cyan-400'} focus:outline-none focus:ring-4 ${styles.focusRing} transition-all duration-300`}
                  placeholder="1234 5678 9012 3456"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={`block mb-2 font-semibold ${theme === 'default' ? 'text-gray-700' : 'text-white/80'}`}>Expiry Date</label>
                  <input
                    type="text"
                    className={`w-full px-4 py-3 rounded-lg border-2 ${theme === 'default' ? 'border-gray-300 bg-white text-gray-800 focus:border-blue-500' : 'border-white/30 bg-white/10 text-white focus:border-cyan-400'} focus:outline-none focus:ring-4 ${styles.focusRing} transition-all duration-300`}
                    placeholder="MM/YY"
                  />
                </div>
                <div>
                  <label className={`block mb-2 font-semibold ${theme === 'default' ? 'text-gray-700' : 'text-white/80'}`}>CVV</label>
                  <input
                    type="text"
                    className={`w-full px-4 py-3 rounded-lg border-2 ${theme === 'default' ? 'border-gray-300 bg-white text-gray-800 focus:border-blue-500' : 'border-white/30 bg-white/10 text-white focus:border-cyan-400'} focus:outline-none focus:ring-4 ${styles.focusRing} transition-all duration-300`}
                    placeholder="123"
                  />
                </div>
              </div>
              <div>
                <label className={`block mb-2 font-semibold ${theme === 'default' ? 'text-gray-700' : 'text-white/80'}`}>Cardholder Name</label>
                <input
                  type="text"
                  className={`w-full px-4 py-3 rounded-lg border-2 ${theme === 'default' ? 'border-gray-300 bg-white text-gray-800 focus:border-blue-500' : 'border-white/30 bg-white/10 text-white focus:border-cyan-400'} focus:outline-none focus:ring-4 ${styles.focusRing} transition-all duration-300`}
                  placeholder="John Doe"
                />
              </div>
              <button
                type="submit"
                className={`w-full py-4 rounded-xl text-white font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 ${styles.button}`}
              >
                Update Payment Info
              </button>
            </form>
          </div>
        );
      default:
        return null;
    }
  };

  const bgGradient = theme === 'traveler' ? 'bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900' : theme === 'driver' ? 'bg-gradient-to-br from-yellow-900 via-orange-900 to-red-900' : 'bg-gradient-to-br from-gray-100 to-blue-100';
  const cardBg = theme === 'default' ? 'bg-white/90 backdrop-blur-xl' : 'bg-white/10 backdrop-blur-xl';
  const navBg = theme === 'default' ? 'bg-gray-50/90' : 'bg-white/10';
  const navActive = theme === 'traveler' ? 'bg-cyan-500 text-white' : theme === 'driver' ? 'bg-yellow-500 text-white' : 'bg-blue-500 text-white';
  const navHover = theme === 'default' ? 'hover:bg-gray-100' : 'hover:bg-white/20';

  return (
    <div className={`min-h-screen ${bgGradient}`}>
      {theme === 'traveler' && <TravelerNav />}
      {theme === 'driver' && <DriverNav />}
      <div className="p-8 flex justify-center items-center">
        <div className={`${cardBg} rounded-3xl shadow-2xl w-full max-w-6xl h-[600px] flex overflow-hidden border border-white/20`}>
          {/* Side Nav */}
          <aside className={`w-80 ${navBg} p-6 border-r ${theme === 'default' ? 'border-gray-200' : 'border-white/20'}`}>
            <h1 className={`text-2xl font-bold mb-6 ${theme === 'default' ? 'text-gray-800' : 'text-white'}`}>User Information</h1>
            <nav className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveMenu(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                      activeMenu === item.id
                        ? navActive
                        : `${theme === 'default' ? 'text-gray-700' : 'text-white/80'} ${navHover}`
                    }`}
                  >
                    <Icon className="text-xl" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 p-8 overflow-y-auto">
            {renderForm()}
          </main>
        </div>
      </div>
    </div>
  );
}
