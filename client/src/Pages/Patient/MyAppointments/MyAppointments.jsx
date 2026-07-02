import React, { useContext, useEffect, useState } from "react";
import axios from "axios";

import ShowAlertMessageContext from "../../../Contexts/showAlertMessage/ShowAlertMessageContext";
import AuthContext from "../../../Contexts/AuthContext/AuthContext";

import AppointmentCard from "../../../Components/AppointmentCard/AppointmentCard";

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);

  const { showAlert } = useContext(ShowAlertMessageContext);
  const { jwtToken } = useContext(AuthContext);

  useEffect(() => {
    const getAppointments = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/appointments/my",
          {
            headers: {
              Authorization: `Bearer ${jwtToken}`,
            },
          },
        );

        setAppointments(response.data.data);
      } catch (err) {
        showAlert(
          "error",
          err.response?.data?.message || "Failed to fetch appointments.",
        );
      }
    };

    getAppointments();
  }, [jwtToken]);

  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-8">
        {/* Heading */}
        <div className="mb-10">
          <h1 className="text-5xl font-bold text-gray-900">My Appointments</h1>

          <p className="text-gray-600 mt-3 text-lg">
            View and manage your booked appointments.
          </p>
        </div>

        {/* Appointments */}
        {appointments.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg p-16 text-center">
            <div className="text-6xl mb-6">📅</div>

            <h2 className="text-3xl font-bold text-gray-800">
              No Appointments Yet
            </h2>

            <p className="text-gray-500 mt-4 text-lg">
              You haven't booked any appointments.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-2">
            {appointments.map((appointment) => (
              <AppointmentCard
                key={appointment._id}
                appointment={appointment}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyAppointments;
