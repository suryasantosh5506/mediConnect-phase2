import React, { useContext } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import AuthContext from "../../Contexts/AuthContext/AuthContext";
import ShowAlertMessageContext from "../../Contexts/showAlertMessage/ShowAlertMessageContext";

const DoctorAppointmentCard = ({ appointment }) => {
  const { jwtToken } = useContext(AuthContext);
  const { showAlert } = useContext(ShowAlertMessageContext);

  const approveAppointment = async () => {
    try {
      await axios.patch(
        `http://localhost:3000/api/doctor/appointments/${appointment._id}/accept`,
        {},
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        },
      );

      showAlert("success", "Appointment approved.");
    } catch (err) {
      showAlert(
        "error",
        err.response?.data?.message || "Failed to approve appointment.",
      );
    }
  };

  const rejectAppointment = async () => {
    try {
      await axios.patch(
        `http://localhost:3000/api/doctor/appointments/${appointment._id}/reject`,
        {},
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        },
      );

      showAlert("success", "Appointment rejected.");
    } catch (err) {
      showAlert(
        "error",
        err.response?.data?.message || "Failed to reject appointment.",
      );
    }
  };

  const completeAppointment = async () => {
    try {
      await axios.patch(
        `http://localhost:3000/api/doctor/appointments/${appointment._id}/complete`,
        {},
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        },
      );

      showAlert("success", "Appointment completed.");
    } catch (err) {
      showAlert(
        "error",
        err.response?.data?.message || "Failed to complete appointment.",
      );
    }
  };

  const statusColor = {
    Pending: "bg-yellow-100 text-yellow-700",
    Approved: "bg-green-100 text-green-700",
    Completed: "bg-blue-100 text-blue-700",
    Rejected: "bg-red-100 text-red-700",
    Cancelled: "bg-gray-200 text-gray-700",
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition p-8 border border-gray-100">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            {appointment.patient.name}
          </h2>

          <p className="text-blue-600 mt-1">{appointment.patient.email}</p>
        </div>

        <span
          className={`px-4 py-2 rounded-full font-semibold ${
            statusColor[appointment.status]
          }`}
        >
          {appointment.status}
        </span>
      </div>

      {/* Details */}
      <div className="mt-6 space-y-4 text-gray-700">
        <div className="flex justify-between">
          <span>📅 Date</span>

          <span className="font-medium">
            {new Date(appointment.appointmentDate).toLocaleDateString()}
          </span>
        </div>

        <div className="flex justify-between">
          <span>🕒 Time</span>

          <span className="font-medium">{appointment.appointmentTime}</span>
        </div>

        <div>
          <p className="font-semibold mb-2">Reason</p>

          <p className="text-gray-600">{appointment.reason}</p>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-8 flex flex-wrap gap-3">
        {appointment.status === "Pending" && (
          <>
            <button
              onClick={approveAppointment}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition"
            >
              Accept
            </button>

            <button
              onClick={rejectAppointment}
              className="flex-1 bg-red-600 hover:bg-red-700 text-white py-3 rounded-xl font-semibold transition"
            >
              Reject
            </button>
          </>
        )}

        {appointment.status === "Approved" && (
          <button
            onClick={completeAppointment}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition"
          >
            Complete
          </button>
        )}

        <Link
          to={`/doctor/appointments/${appointment._id}`}
          className="flex-1 text-center bg-gray-800 hover:bg-black text-white py-3 rounded-xl font-semibold transition"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default DoctorAppointmentCard;
