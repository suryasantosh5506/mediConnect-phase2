import React from "react";
import { useNavigate } from "react-router-dom";

const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-orange-100 flex items-center justify-center px-6">
      <div className="max-w-5xl w-full bg-white rounded-[40px] shadow-2xl overflow-hidden grid lg:grid-cols-2">
        {/* Left */}
        <div className="bg-gradient-to-br from-red-600 via-red-500 to-orange-500 text-white p-12 flex flex-col justify-center">
          <div className="text-8xl mb-6">🚫</div>

          <h1 className="text-6xl font-extrabold">403</h1>

          <h2 className="text-4xl font-bold mt-4">Access Denied</h2>

          <p className="mt-6 text-lg leading-8 text-red-100">
            You don't have permission to access this page. This area is
            restricted based on your account role.
          </p>

          <div className="mt-10 space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">✔</span>
              <p>Protected Route</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-2xl">✔</span>
              <p>Role-Based Authorization</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-2xl">✔</span>
              <p>Secure Access Control</p>
            </div>
          </div>
        </div>

        {/* Right */}
        <div className="p-12 flex flex-col justify-center items-center text-center">
          <div className="w-36 h-36 rounded-full bg-red-100 flex items-center justify-center shadow-lg">
            <span className="text-7xl">🔒</span>
          </div>

          <h2 className="text-4xl font-bold text-gray-800 mt-8">
            Unauthorized
          </h2>

          <p className="text-gray-500 mt-4 text-lg leading-8 max-w-md">
            It looks like you're trying to access a page that isn't available
            for your current account.
          </p>

          <div className="flex gap-4 mt-10">
            <button
              onClick={() => navigate("/")}
              className="px-8 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold transition duration-300 shadow-lg"
            >
              🏠 Home
            </button>

            <button
              onClick={() => navigate(-1)}
              className="px-8 py-3 rounded-xl border border-gray-300 hover:bg-gray-100 font-semibold transition duration-300"
            >
              ← Go Back
            </button>
          </div>

          <p className="mt-10 text-sm text-gray-400">
            Error Code:{" "}
            <span className="font-semibold">HTTP 403 Forbidden</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Unauthorized;
