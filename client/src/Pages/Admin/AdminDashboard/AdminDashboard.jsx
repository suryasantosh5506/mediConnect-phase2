import React, { useContext, useEffect, useState } from "react";
import axios from "axios";

import ShowAlertMessageContext from "../../../Contexts/showAlertMessage/ShowAlertMessageContext";
import AuthContext from "../../../Contexts/AuthContext/AuthContext";

const AdminDashboard = () => {
  const { jwtToken } = useContext(AuthContext);
  const { showAlert } = useContext(ShowAlertMessageContext);

  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {
    const getAdminDashboard = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/admin/dashboard",
          {
            headers: {
              Authorization: `Bearer ${jwtToken}`,
            },
          },
        );

        setDashboard(response.data.data);
      } catch (err) {
        showAlert(
          "error",
          err.response?.data?.message || "Failed to load dashboard.",
        );
      }
    };

    getAdminDashboard();
  }, [jwtToken]);

  if (!dashboard) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-semibold">
        Loading...
      </div>
    );
  }

  const totalDoctors =
    dashboard.approvedDoctors +
    dashboard.pendingApplications +
    dashboard.rejectedDoctors;

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-5xl font-bold text-gray-900">Admin Dashboard</h1>

          <p className="text-gray-600 mt-3 text-lg">
            Welcome back,
            <span className="text-blue-600 font-semibold"> Admin</span>
          </p>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-600">
            <p className="text-gray-500">Total Users</p>

            <h2 className="text-4xl font-bold mt-2 text-blue-600">
              {dashboard.totalUsers}
            </h2>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-green-600">
            <p className="text-gray-500">Total Doctors</p>

            <h2 className="text-4xl font-bold mt-2 text-green-600">
              {totalDoctors}
            </h2>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-yellow-500">
            <p className="text-gray-500">Pending Applications</p>

            <h2 className="text-4xl font-bold mt-2 text-yellow-500">
              {dashboard.pendingApplications}
            </h2>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-purple-600">
            <p className="text-gray-500">Approved Doctors</p>

            <h2 className="text-4xl font-bold mt-2 text-purple-600">
              {dashboard.approvedDoctors}
            </h2>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-cyan-600">
            <p className="text-gray-500">Appointments</p>

            <h2 className="text-4xl font-bold mt-2 text-cyan-600">
              {dashboard.totalAppointments}
            </h2>
          </div>
        </div>

        {/* Appointment Statistics */}
        <div className="mt-10 bg-white rounded-3xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">
            Appointment Statistics
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-yellow-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-yellow-700">Pending</h3>

              <p className="mt-4 text-4xl font-bold text-yellow-600">
                {dashboard.pendingAppointments}
              </p>
            </div>

            <div className="bg-green-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-green-700">Approved</h3>

              <p className="mt-4 text-4xl font-bold text-green-600">
                {dashboard.approvedAppointments}
              </p>
            </div>

            <div className="bg-blue-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-blue-700">Completed</h3>

              <p className="mt-4 text-4xl font-bold text-blue-600">
                {dashboard.completedAppointments}
              </p>
            </div>

            <div className="bg-red-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-red-700">Cancelled</h3>

              <p className="mt-4 text-4xl font-bold text-red-600">
                {dashboard.cancelledAppointments}
              </p>
            </div>
          </div>
        </div>

        {/* Doctor Applications */}
        <div className="mt-10 bg-white rounded-3xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">
            Doctor Applications
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-yellow-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-yellow-700">Pending</h3>

              <p className="mt-4 text-4xl font-bold text-yellow-600">
                {dashboard.pendingApplications}
              </p>
            </div>

            <div className="bg-green-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-green-700">Approved</h3>

              <p className="mt-4 text-4xl font-bold text-green-600">
                {dashboard.approvedDoctors}
              </p>
            </div>

            <div className="bg-red-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-red-700">Rejected</h3>

              <p className="mt-4 text-4xl font-bold text-red-600">
                {dashboard.rejectedDoctors}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
