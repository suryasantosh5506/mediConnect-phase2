import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

import AuthContext from "../../../Contexts/AuthContext/AuthContext";
import ShowAlertMessageContext from "../../../Contexts/showAlertMessage/ShowAlertMessageContext";

const DoctorAppointmentDetails = () => {
  const { appointmentId } = useParams();

  const { jwtToken } = useContext(AuthContext);
  const { showAlert } = useContext(ShowAlertMessageContext);

  const [appointment, setAppointment] = useState(null);
  const [doctorNotes, setDoctorNotes] = useState("");

  useEffect(() => {
    const getAppointment = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/appointments/${appointmentId}`,
          {
            headers: {
              Authorization: `Bearer ${jwtToken}`,
            },
          },
        );

        setAppointment(response.data.data);
        setDoctorNotes(response.data.data.doctorNotes || "");
      } catch (err) {
        showAlert(
          "error",
          err.response?.data?.message || "Failed to fetch appointment.",
        );
      }
    };

    getAppointment();
  }, [appointmentId, jwtToken]);

  const saveNotes = async () => {
    try {
      await axios.patch(
        `http://localhost:3000/api/doctor/appointments/${appointmentId}/notes`,
        {
          doctorNotes,
        },
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        },
      );

      showAlert("success", "Notes saved successfully.");
    } catch (err) {
      showAlert(
        "error",
        err.response?.data?.message || "Failed to save notes.",
      );
    }
  };

  const approveAppointment = async () => {
    try {
      await axios.patch(
        `http://localhost:3000/api/doctor/appointments/${appointmentId}/accept`,
        {},
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        },
      );

      setAppointment({ ...appointment, status: "Approved" });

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
        `http://localhost:3000/api/doctor/appointments/${appointmentId}/reject`,
        {},
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        },
      );

      setAppointment({ ...appointment, status: "Rejected" });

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
        `http://localhost:3000/api/doctor/appointments/${appointmentId}/complete`,
        {},
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        },
      );

      setAppointment({ ...appointment, status: "Completed" });

      showAlert("success", "Appointment completed.");
    } catch (err) {
      showAlert(
        "error",
        err.response?.data?.message || "Failed to complete appointment.",
      );
    }
  };

  if (!appointment) {
    return (
      <div className="min-h-screen flex justify-center items-center text-2xl font-semibold">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-8">
        <h1 className="text-5xl font-bold text-gray-900 mb-10">
          Appointment Details
        </h1>

        {/* Patient Information */}
        <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-blue-600 mb-6">
            Patient Information
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-gray-500">Name</p>
              <p className="text-xl font-semibold">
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

            <div>
              <p className="text-gray-500">Status</p>

              <span
                className={`inline-block mt-2 px-4 py-2 rounded-full font-semibold ${
                  appointment.status === "Pending"
                    ? "bg-yellow-100 text-yellow-700"
                    : appointment.status === "Approved"
                      ? "bg-green-100 text-green-700"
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
          </div>
        </div>

        {/* Appointment */}
        <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-blue-600 mb-6">
            Appointment Information
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-gray-500">Date</p>
              <p>
                {new Date(appointment.appointmentDate).toLocaleDateString()}
              </p>
            </div>

            <div>
              <p className="text-gray-500">Time</p>
              <p>{appointment.appointmentTime}</p>
            </div>

            <div className="md:col-span-2">
              <p className="text-gray-500 mb-2">Reason for Consultation</p>

              <div className="bg-slate-100 rounded-xl p-4">
                {appointment.reason}
              </div>
            </div>
          </div>
        </div>

        {/* Payment */}
        <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-blue-600 mb-6">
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

        {/* Doctor Notes */}
        <div className="bg-white rounded-3xl shadow-lg p-8 mb-8">
          <h2 className="text-3xl font-bold text-blue-600 mb-6">
            Doctor Notes
          </h2>

          <textarea
            rows={6}
            value={doctorNotes}
            onChange={(e) => setDoctorNotes(e.target.value)}
            placeholder="Write consultation notes..."
            className="w-full border rounded-xl p-4 outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />

          <button
            onClick={saveNotes}
            className="mt-6 bg-gray-800 hover:bg-black text-white px-8 py-3 rounded-xl font-semibold transition"
          >
            Save Notes
          </button>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-4">
          {appointment.status === "Pending" && (
            <>
              <button
                onClick={approveAppointment}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-xl font-semibold transition"
              >
                Accept Appointment
              </button>

              <button
                onClick={rejectAppointment}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-xl font-semibold transition"
              >
                Reject Appointment
              </button>
            </>
          )}

          {appointment.status === "Approved" && (
            <button
              onClick={completeAppointment}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-semibold transition"
            >
              Complete Appointment
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorAppointmentDetails;
