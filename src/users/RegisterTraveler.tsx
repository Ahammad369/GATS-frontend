import React from 'react';

// Traveler Registration Page
export default function RegisterTraveler() {
  const safeRequire = (path: string, fallback: string) => {
    try {
      return require(`${path}`);
    } catch (e) {
      return fallback;
    }
  };
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-blue-100 via-cyan-100 to-purple-100">
      <div className="flex-1 flex flex-col justify-center items-center p-8">
        <img
          src={safeRequire('../../assets/images/travelers.png', 'https://placehold.co/160x160/dbeafe/1e40af?text=Travelers')}
          alt="Traveler"
          className="w-40 mb-6 drop-shadow-xl"
        />
        <h2 className="text-3xl font-bold text-blue-700 mb-2">Traveler Registration</h2>
        <p className="mb-8 text-blue-500">Sign up to explore and book your next adventure!</p>
        <button
          className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-bold shadow hover:scale-105 transition-transform"
          onClick={() => window.location.href='/dashboard/traveler'}
        >
          Register
        </button>
      </div>
      <div className="hidden md:flex flex-1 items-center justify-center p-8">
        <img
          src={safeRequire('../../assets/images/tourist-places.png', 'https://placehold.co/384x256/e0f2fe/0369a1?text=Tourist+Places')}
          alt="Tourist Places"
          className="w-96 rounded-3xl shadow-2xl"
        />
      </div>
    </div>
  );
}
