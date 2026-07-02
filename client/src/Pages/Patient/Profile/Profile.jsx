import React, { useContext } from "react";

import AuthContext from "../../../Contexts/AuthContext/AuthContext";

const Profile = () => {
  const { user } = useContext(AuthContext);

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-5xl mx-auto px-6">
        {/* Heading */}
        <div className="mb-10">
          <h1 className="text-5xl font-bold text-gray-800">My Profile</h1>

          <p className="text-gray-500 mt-2 text-lg">
            View your account information.
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          {/* Top Banner */}
          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 h-40 flex justify-center items-end">
            <div className="w-28 h-28 rounded-full bg-white border-4 border-white shadow-lg flex items-center justify-center text-5xl font-bold text-blue-600 translate-y-14">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
          </div>

          <div className="pt-20 pb-10 px-8">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-gray-800">{user?.name}</h2>

              <p className="text-blue-600 capitalize text-lg mt-2">
                {user?.role}
              </p>
            </div>

            {/* Details */}
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-slate-50 rounded-2xl p-6">
                <p className="text-gray-500 text-sm mb-2">Full Name</p>

                <p className="text-xl font-semibold text-gray-800">
                  {user?.name}
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6">
                <p className="text-gray-500 text-sm mb-2">Email Address</p>

                <p className="text-xl font-semibold text-gray-800 break-all">
                  {user?.email}
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6">
                <p className="text-gray-500 text-sm mb-2">Phone Number</p>

                <p className="text-xl font-semibold text-gray-800">
                  {user?.phone || "Not Provided"}
                </p>
              </div>

              <div className="bg-slate-50 rounded-2xl p-6">
                <p className="text-gray-500 text-sm mb-2">Account Type</p>

                <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold capitalize">
                  {user?.role}
                </span>
              </div>
            </div>

            {/* Account Information */}
            <div className="mt-10 bg-blue-50 rounded-2xl p-6 border border-blue-100">
              <h3 className="text-2xl font-bold text-blue-700 mb-4">
                Account Information
              </h3>

              <div className="space-y-3 text-gray-700">
                <div className="flex justify-between">
                  <span>User Name</span>

                  {user?.role === "doctor" ? (
                    <span className="font-medium">Dr. {user?.name}</span>
                  ) : user?.role === "admin" ? (
                    <span className="font-medium">Admin</span>
                  ) : (
                    <span className="font-medium">{user?.name}</span>
                  )}
                </div>

                <div className="flex justify-between">
                  <span>Status</span>

                  <span className="text-green-600 font-semibold">Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
