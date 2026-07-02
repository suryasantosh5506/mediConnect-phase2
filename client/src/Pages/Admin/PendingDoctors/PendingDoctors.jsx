import React, { useContext, useEffect, useState } from "react";
import axios from "axios";

import AuthContext from "../../../Contexts/AuthContext/AuthContext";
import ShowAlertMessageContext from "../../../Contexts/showAlertMessage/ShowAlertMessageContext";

import PendingDoctorCard from "../../../Components/PendingDoctorCard/PendingDoctorCard";

const PendingDoctors = () => {
  const { jwtToken } = useContext(AuthContext);
  const { showAlert } = useContext(ShowAlertMessageContext);

  const [pendingDoctors, setPendingDoctors] = useState([]);

  useEffect(() => {
    const getPendingDoctors = async () => {
      try {
        const response = await axios.get(
          "http://localhost:3000/api/admin/doctors/pending",
          {
            headers: {
              Authorization: `Bearer ${jwtToken}`,
            },
          },
        );

        setPendingDoctors(response.data.data);
      } catch (err) {
        showAlert(
          "error",
          err.response?.data?.message || "Failed to fetch pending doctors.",
        );
      }
    };

    getPendingDoctors();
  }, [jwtToken]);

  const approveDoctor = async (id) => {
    try {
      await axios.patch(
        `http://localhost:3000/api/doctor/${id}/approve`,
        {},
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        },
      );

      setPendingDoctors((prev) => prev.filter((doctor) => doctor._id !== id));

      showAlert("success", "Doctor approved successfully.");
    } catch (err) {
      showAlert(
        "error",
        err.response?.data?.message || "Failed to approve doctor.",
      );
    }
  };

  const rejectDoctor = async (id) => {
    try {
      await axios.patch(
        `http://localhost:3000/api/doctor/${id}/reject`,
        {},
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        },
      );

      setPendingDoctors((prev) => prev.filter((doctor) => doctor._id !== id));

      showAlert("success", "Doctor rejected successfully.");
    } catch (err) {
      showAlert(
        "error",
        err.response?.data?.message || "Failed to reject doctor.",
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-7xl mx-auto px-8">
        <h1 className="text-5xl font-bold text-gray-900 mb-10">
          Pending Doctor Applications
        </h1>

        {pendingDoctors.length === 0 ? (
          <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
            <h2 className="text-2xl font-semibold text-gray-700">
              No Pending Applications
            </h2>

            <p className="text-gray-500 mt-3">
              All doctor applications have been reviewed.
            </p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-8">
            {pendingDoctors.map((doctor) => (
              <PendingDoctorCard
                key={doctor._id}
                doctor={doctor}
                approveDoctor={approveDoctor}
                rejectDoctor={rejectDoctor}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PendingDoctors;
