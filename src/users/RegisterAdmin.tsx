import React, { useState } from 'react';

// Admin/Agent Registration and Login Page
export default function RegisterAdmin() {
  const [isLogin, setIsLogin] = useState(false);

  // Helper to safely require images
  const safeRequire = (path: string, fallback: string) => {
    try {
      return require(`${path}`);
    } catch (e) {
      return fallback;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = '/dashboard/admin';
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-gray-100 via-purple-100 to-blue-100">
      <div className="flex-1 flex flex-col justify-center items-center p-8">
        <img
          src={safeRequire('../../assets/logos/agency-logo.png', 'https://placehold.co/160x160/ccfbf1/0f766e?text=GATS')}
          alt="Admin/Agent"
          className="w-40 mb-6 drop-shadow-xl"
        />
        <h2 className="text-3xl font-bold text-purple-700 mb-2">
          {isLogin ? 'Admin Login' : 'Admin/Agent Registration'}
        </h2>
        <p className="mb-8 text-purple-500">
          {isLogin ? 'Welcome back! Please log in to continue.' : 'Register to manage bookings, users, and services!'}
        </p>
        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
          {!isLogin && (
            <>
              <input
                type="text"
                placeholder="Full Name"
                className="w-full px-4 py-3 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full px-4 py-3 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
                required
              />
            </>
          )}
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-lg border border-purple-300 focus:outline-none focus:ring-2 focus:ring-purple-500"
            required
          />
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-purple-400 to-blue-400 text-white font-bold shadow hover:scale-105 transition-transform"
          >
            {isLogin ? 'Login' : 'Register'}
          </button>
        </form>
        <button
          onClick={() => setIsLogin(!isLogin)}
          className="mt-4 text-purple-600 hover:text-purple-800 underline"
        >
          {isLogin ? 'Need to register?' : 'Already have an account?'}
        </button>
      </div>
      <div className="hidden md:flex flex-1 items-center justify-center p-8">
        <img
          src={safeRequire('../../assets/images/temple.png', 'https://placehold.co/384x256/f3e8ff/7e22ce?text=Temple')}
          alt="Temple"
          className="w-96 rounded-3xl shadow-2xl"
        />
      </div>
    </div>
  );
}
