import React, { useState } from 'react';

// Driver/Owner Registration and Login Page
export default function RegisterDriver() {
  const [isLogin, setIsLogin] = useState(false);

  const safeRequire = (path: string, fallback: string) => {
    try {
      return require(`${path}`);
    } catch (e) {
      return fallback;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = '/dashboard/driver';
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-yellow-100 via-orange-100 to-red-100">
      <div className="flex-1 flex flex-col justify-center items-center p-8">
        <img
          src={safeRequire('../../assets/images/cab-driver.png', 'https://placehold.co/160x160/fef3c7/b45309?text=Cab+Driver')}
          alt="Driver"
          className="w-40 mb-6 drop-shadow-xl"
        />
        <h2 className="text-3xl font-bold text-yellow-700 mb-2">
          {isLogin ? 'Driver Login' : 'Driver/Owner Registration'}
        </h2>
        <p className="mb-8 text-yellow-600">
          {isLogin ? 'Welcome back! Please log in to continue.' : 'Join to offer your cab or car services to travelers!'}
        </p>
        <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
          {!isLogin && (
            <>
              <input
                type="text"
                placeholder="Full Name"
                className="w-full px-4 py-3 rounded-lg border border-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                required
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 rounded-lg border border-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                required
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full px-4 py-3 rounded-lg border border-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
                required
              />
            </>
          )}
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 rounded-lg border border-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            required
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 rounded-lg border border-yellow-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
            required
          />
          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-yellow-400 to-orange-400 text-white font-bold shadow hover:scale-105 transition-transform"
          >
            {isLogin ? 'Login' : 'Register'}
          </button>
        </form>
        <button
          onClick={() => setIsLogin(!isLogin)}
          className="mt-4 text-yellow-600 hover:text-yellow-800 underline"
        >
          {isLogin ? 'Need to register?' : 'Already have an account?'}
        </button>
      </div>
      <div className="hidden md:flex flex-1 items-center justify-center p-8">
        <img
          src={safeRequire('../../assets/images/cab.png', 'https://placehold.co/384x256/ffedd5/c2410c?text=Cab')}
          alt="Cab"
          className="w-96 rounded-3xl shadow-2xl"
        />
      </div>
    </div>
  );
}
