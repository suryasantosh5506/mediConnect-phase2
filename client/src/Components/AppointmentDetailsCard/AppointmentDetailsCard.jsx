import React from "react";
import { useNavigate } from "react-router-dom";

const AppointmentDetailsCard = ({ appointment }) => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-5xl font-bold text-gray-800">
            Appointment Details
          </h1>

          <p className="text-gray-500 mt-2 text-lg">
            View complete information about your appointment.
          </p>
        </div>

        {appointment && (
          <>
            {/* Status */}
            <div className="bg-white rounded-3xl shadow-lg p-8 mb-8 flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  Appointment Status
                </h2>

                <p className="text-gray-500 mt-2">
                  {new Date(appointment.appointmentDate).toLocaleDateString()} •{" "}
                  {appointment.appointmentTime}
                </p>
              </div>

              <span
                className={`px-6 py-3 rounded-full font-semibold text-lg ${
                  appointment.status === "Approved"
                    ? "bg-green-100 text-green-700"
                    : appointment.status === "Pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : appointment.status === "Completed"
                        ? "bg-blue-100 text-blue-700"
                        : appointment.status === "Rejected"
                          ? "bg-red-100 text-red-700"
                          : "bg-gray-200 text-gray-700"
                }`}
              >
                {appointment.status}
              </span>
            </div>

            {/* Doctor + Patient */}
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              {/* Doctor */}
              <div className="bg-white rounded-3xl shadow-lg p-8">
                <h2 className="text-2xl font-bold mb-6 text-blue-600">
                  Doctor Information
                </h2>

                <div className="space-y-4">
                  <div>
                    <p className="text-gray-500">Doctor</p>
                    <p className="font-semibold text-lg">
                      Dr. {appointment.doctor.user.name}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-500">Specialization</p>
                    <p>{appointment.doctor.specialization}</p>
                  </div>

                  <div>
                    <p className="text-gray-500">Hospital</p>
                    <p>{appointment.doctor.hospitalName}</p>
                  </div>

                  <div>
                    <p className="text-gray-500">Consultation Fee</p>
                    <p className="font-semibold text-green-600">
                      ₹{appointment.doctor.consultationFee}
                    </p>
                  </div>
                </div>
              </div>

              {/* Patient */}
              <div className="bg-white rounded-3xl shadow-lg p-8">
                <h2 className="text-2xl font-bold mb-6 text-blue-600">
                  Patient Information
                </h2>

                <div className="space-y-4">
                  <div>
                    <p className="text-gray-500">Name</p>
                    <p className="font-semibold text-lg">
                      {appointment.patient.name}
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-500">Email</p>
                    <p>{appointment.patient.email}</p>
                  </div>

                  <div>
                    <p className="text-gray-500">Phone</p>
                    <p>{appointment.patient.phone}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Reason */}
            <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold mb-5 text-blue-600">
                Reason for Consultation
              </h2>

              <p className="text-gray-700 leading-8">{appointment.reason}</p>
            </div>

            {/* Doctor Notes */}
            <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold mb-5 text-blue-600">
                Doctor Notes
              </h2>

              {appointment.doctorNotes ? (
                <p className="text-gray-700 leading-8">
                  {appointment.doctorNotes}
                </p>
              ) : (
                <p className="text-gray-400 italic">
                  Doctor hasn't added any notes yet.
                </p>
              )}
            </div>

            {/* Payment */}
            <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">
              <h2 className="text-2xl font-bold mb-5 text-blue-600">
                Payment Information
              </h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-gray-500">Consultation Fee</p>

                  <p className="text-2xl font-bold text-green-600">
                    ₹{appointment.doctor.consultationFee}
                  </p>
                </div>

                <div>
                  <p className="text-gray-500">Payment Status</p>

                  <p className="text-xl font-semibold">
                    {appointment.paymentStatus}
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-5">
              <button
                onClick={() => navigate(`/doctors/${appointment.doctor._id}`)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-semibold transition"
              >
                View Doctor
              </button>

              {(appointment.status === "Pending" ||
                appointment.status === "Approved") && (
                <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-semibold transition">
                  Cancel Appointment
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AppointmentDetailsCard;
