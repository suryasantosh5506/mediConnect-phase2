
import React from "react";
import { Link } from "react-router-dom";

const AppointmentCard = ({ appointment, onCancel, cancelling }) => {
  const getStatusStyle = (status) => {
    switch (status) {
      case "Approved":
        return "bg-green-100 text-green-700";

      case "Pending":
        return "bg-yellow-100 text-yellow-700";

      case "Rejected":
        return "bg-red-100 text-red-700";

      case "Completed":
        return "bg-blue-100 text-blue-700";

      case "Cancelled":
        return "bg-gray-200 text-gray-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const handleCancel = () => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (confirmed) {
      onCancel(appointment._id);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 border border-gray-100">

      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Dr. {appointment.doctor.user.name}
          </h2>

          <p className="text-blue-600 font-semibold mt-1">
            {appointment.doctor.specialization}
          </p>
        </div>

        <span
          className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusStyle(
            appointment.status
          )}`}
        >
          {appointment.status}
        </span>
      </div>

      {/* Appointment Details */}
      <div className="mt-6 space-y-3 text-gray-700">
        <div className="flex justify-between">
          <span>📅 Date</span>
          <span className="font-medium">
            {new Date(
              appointment.appointmentDate
            ).toLocaleDateString()}
          </span>
        </div>

        <div className="flex justify-between">
          <span>🕒 Time</span>
          <span className="font-medium">
            {appointment.appointmentTime}
          </span>
        </div>

        <div className="flex justify-between">
          <span>🏥 Hospital</span>
          <span className="font-medium">
            {appointment.doctor.hospitalName}
          </span>
        </div>

        <div className="flex justify-between">
          <span>💰 Fee</span>
          <span className="font-semibold text-green-600">
            ₹{appointment.doctor.consultationFee}
          </span>
        </div>
      </div>

      {/* Buttons */}
      <div className="mt-8 flex flex-wrap gap-3">

        <Link
          to={`/my-appointments/${appointment._id}`}
          className="flex-1 text-center bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition cursor-pointer"
        >
          View Details
        </Link>

        <Link
          to={`/doctors/${appointment.doctor._id}`}
          className="flex-1 text-center bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold transition cursor-pointer"
        >
          View Doctor
        </Link>

        {(appointment.status === "Pending" ||
          appointment.status === "Approved") && (
          <button
            type="button"
            onClick={handleCancel}
            disabled={cancelling}
            className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-white py-3 rounded-xl font-semibold transition cursor-pointer disabled:cursor-not-allowed"
          >
            {cancelling ? "Cancelling..." : "Cancel"}
          </button>
        )}

      </div>
    </div>
  );
};

export default AppointmentCard;
