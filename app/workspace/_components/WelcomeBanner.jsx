import React from 'react';

function WelcomeBanner() {
  return (
    <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-2xl shadow-lg p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between">
      <div className="text-center sm:text-left">
        <h1 className="text-3xl font-bold mb-2">Welcome Back!</h1>
        <p className="text-sm sm:text-base text-white/90">
          Let’s make something amazing today ✨
        </p>
      </div>

      <button className="mt-4 sm:mt-0 bg-white text-indigo-600 font-semibold px-5 py-2 rounded-full shadow-md hover:bg-indigo-50 transition-all duration-300">
        Get Started
      </button>
    </div>
  );
}

export default WelcomeBanner;
