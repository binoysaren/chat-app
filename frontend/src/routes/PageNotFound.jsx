import React from 'react';
import { Link } from 'react-router-dom';

const PageNotFound = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-400 via-pink-300 to-indigo-400 animate-gradient-x"></div>

      {/* Glassmorphism Card */}
      <div className="relative z-10 w-10/12 sm:w-8/12 lg:w-6/12 bg-white/30 backdrop-blur-md shadow-xl rounded-2xl p-10 text-center border border-white/40">
        <h1 className="text-9xl font-extrabold text-white drop-shadow-lg">404</h1>
        <h2 className="text-4xl sm:text-5xl font-semibold text-white mt-6">Oops! Page not found</h2>
        <p className="text-lg text-white/90 mt-4">
          The page you are looking for doesn’t exist. It might have been moved or deleted.
        </p>

        {/* Back to Home Button */}
        <Link
          to="/"
          className="inline-block mt-8 px-6 py-3 text-lg font-medium rounded-xl bg-white/80 hover:bg-white text-indigo-600 shadow-md transition transform hover:scale-105"
        >
          ⬅ Back to Home
        </Link>
      </div>
    </div>
  );
};

export default PageNotFound;
