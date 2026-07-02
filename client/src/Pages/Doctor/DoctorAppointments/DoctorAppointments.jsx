import React, { useContext, useEffect, useState } from "react";
import axios from "axios";

import ShowAlertMessageContext from "../../../Contexts/showAlertMessage/ShowAlertMessageContext";
import AuthContext from "../../../Contexts/AuthContext/AuthContext";
import DoctorAppointmentCard from "../../../Components/DoctorAppointmentCard/DoctorAppointmentCard";

const DoctorAppointments = () => {
  const { showAlert } = useContext(ShowAlertMessageContext);
  const { jwtToken } = useContext(AuthContext);

  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    const getAppointments = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/doctor/appointments",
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
  }, [jwtToken, showAlert]);

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-8">
        <h1 className="text-5xl font-bold text-gray-900 mb-10">
          My Appointments
        </h1>

        {appointments.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-lg p-10 text-center">
            <h2 className="text-2xl font-semibold text-gray-700">
              No appointments found.
            </h2>

            <p className="text-gray-500 mt-3">
              You don't have any appointments yet.
            </p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-8">
            {appointments.map((appointment) => (
              <DoctorAppointmentCard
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

export default DoctorAppointments;
