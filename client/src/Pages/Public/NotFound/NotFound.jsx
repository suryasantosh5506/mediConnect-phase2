import React from "react";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-white to-cyan-100 px-4">
      <div className="bg-white rounded-3xl shadow-2xl p-12 text-center max-w-xl w-full">
        <h1 className="text-8xl font-extrabold text-blue-600">404</h1>

        <h2 className="text-4xl font-bold text-gray-800 mt-6">
          Page Not Found
        </h2>

        <p className="text-gray-600 mt-4 text-lg leading-8">
          Sorry, the page you're looking for doesn't exist or has been moved.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <button
            onClick={() => navigate("/")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition"
          >
            Go Home
          </button>

          <button
            onClick={() => navigate(-1)}
            className="border border-gray-300 hover:bg-gray-100 px-8 py-3 rounded-xl font-semibold transition"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
