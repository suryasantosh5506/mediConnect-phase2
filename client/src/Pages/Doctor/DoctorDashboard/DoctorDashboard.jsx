import React, { useContext, useEffect, useState } from "react";
import axios from "axios";

import ShowAlertMessageContext from "../../../Contexts/showAlertMessage/ShowAlertMessageContext";
import AuthContext from "../../../Contexts/AuthContext/AuthContext";

const DoctorDashboard = () => {
  const { showAlert } = useContext(ShowAlertMessageContext);
  const { jwtToken } = useContext(AuthContext);

  const [doctorDashboard, setDoctorDashboard] = useState(null);

  useEffect(() => {
    const getDoctorDashboard = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/doctor/dashboard",
          {
            headers: {
              Authorization: `Bearer ${jwtToken}`,
            },
          },
        );

        setDoctorDashboard(response.data.data);
      } catch (err) {
        showAlert(
          "error",
          err.response?.data?.message || "Failed to load dashboard.",
        );
      }
    };

    getDoctorDashboard();
  }, [jwtToken]);

  if (!doctorDashboard) {
    return (
      <div className="min-h-screen flex items-center justify-center text-2xl font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-5xl font-bold text-gray-900">Doctor Dashboard</h1>

          <p className="text-gray-600 mt-3 text-lg">
            Welcome back,
            <span className="text-blue-600 font-semibold">
              {" "}
              Dr. {doctorDashboard.doctor.user.name}
            </span>
          </p>
        </div>

        {/* Statistics */}
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-blue-600">
            <p className="text-gray-500">Total Appointments</p>

            <h2 className="text-4xl font-bold mt-2 text-blue-600">
              {doctorDashboard.totalAppointments}
            </h2>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-yellow-500">
            <p className="text-gray-500">Pending</p>

            <h2 className="text-4xl font-bold mt-2 text-yellow-500">
              {doctorDashboard.pendingAppointments}
            </h2>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-green-600">
            <p className="text-gray-500">Approved</p>

            <h2 className="text-4xl font-bold mt-2 text-green-600">
              {doctorDashboard.approvedAppointments}
            </h2>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-purple-600">
            <p className="text-gray-500">Completed</p>

            <h2 className="text-4xl font-bold mt-2 text-purple-600">
              {doctorDashboard.completedAppointments}
            </h2>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border-l-4 border-cyan-600">
            <p className="text-gray-500">Today's Appointments</p>

            <h2 className="text-4xl font-bold mt-2 text-cyan-600">
              {doctorDashboard.todaysAppointments}
            </h2>
          </div>
        </div>

        {/* Doctor Information */}
        <div className="mt-10 bg-white rounded-3xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-8">
            Doctor Information
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-500">Name</p>

              <p className="text-xl font-semibold">
                Dr. {doctorDashboard.doctor.user.name}
              </p>
            </div>

            <div>
              <p className="text-gray-500">Specialization</p>

              <p className="text-xl font-semibold">
                {doctorDashboard.doctor.specialization}
              </p>
            </div>

            <div>
              <p className="text-gray-500">Qualification</p>

              <p className="text-xl font-semibold">
                {doctorDashboard.doctor.qualification}
              </p>
            </div>

            <div>
              <p className="text-gray-500">Experience</p>

              <p className="text-xl font-semibold">
                {doctorDashboard.doctor.yearsOfExperience} Years
              </p>
            </div>

            <div>
              <p className="text-gray-500">Hospital</p>

              <p className="text-xl font-semibold">
                {doctorDashboard.doctor.hospitalName}
              </p>
            </div>

            <div>
              <p className="text-gray-500">Consultation Fee</p>

              <p className="text-xl font-semibold text-green-600">
                ₹{doctorDashboard.doctor.consultationFee}
              </p>
            </div>
          </div>
        </div>

        {/* Availability */}
        <div className="mt-10 bg-white rounded-3xl shadow-lg p-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">
            Availability
          </h2>

          <div className="flex flex-wrap gap-3 mb-6">
            {doctorDashboard.doctor.availableDays.map((day) => (
              <span
                key={day}
                className="bg-blue-100 text-blue-700 px-5 py-2 rounded-full font-semibold"
              >
                {day}
              </span>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <p className="text-gray-500">Working Hours</p>

              <p className="font-semibold text-lg">
                {doctorDashboard.doctor.workingHours.start} -{" "}
                {doctorDashboard.doctor.workingHours.end}
              </p>
            </div>

            <div>
              <p className="text-gray-500">Break Time</p>

              <p className="font-semibold text-lg">
                {doctorDashboard.doctor.breakTime.start} -{" "}
                {doctorDashboard.doctor.breakTime.end}
              </p>
            </div>

            <div>
              <p className="text-gray-500">Appointment Slot</p>

              <p className="font-semibold text-lg">
                {doctorDashboard.doctor.timeSlot} Minutes
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
