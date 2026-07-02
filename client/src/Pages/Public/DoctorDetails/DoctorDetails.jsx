import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

import ShowAlertMessageContext from "./../../../Contexts/showAlertMessage/ShowAlertMessageContext";

const DoctorDetails = () => {
  const { showAlert } = useContext(ShowAlertMessageContext);

  const navigate = useNavigate();
  const { id } = useParams();

  const [doctor, setDoctor] = useState({});

  useEffect(() => {
    const getDoctorDetails = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/doctor/${id}`,
        );

        setDoctor(response.data.data);
      } catch (err) {
        showAlert(
          "error",
          err.response?.data?.message || "Failed to fetch doctor details.",
        );
      }
    };

    getDoctorDetails();
  }, [id]);

  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-6xl mx-auto px-8">
        {/* Header */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-500 h-36 relative">
            <div className="absolute left-10 -bottom-12">
              <div className="w-24 h-24 rounded-full bg-white border-4 border-white shadow-lg flex items-center justify-center text-4xl font-bold text-blue-600">
                {doctor?.user?.name?.charAt(0).toUpperCase()}
              </div>
            </div>
          </div>

          <div className="pt-16 px-10 pb-10">
            <h1 className="text-4xl font-bold text-gray-800">
              Dr. {doctor?.user?.name}
            </h1>

            <p className="text-xl text-blue-600 font-semibold mt-2">
              {doctor?.specialization}
            </p>

            <div className="flex flex-wrap gap-4 mt-6">
              <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-semibold">
                ⭐ {doctor?.averageRating}
              </span>

              <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold">
                {doctor?.yearsOfExperience} Years Experience
              </span>

              <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">
                ₹ {doctor?.consultationFee}
              </span>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="grid lg:grid-cols-2 gap-8 mt-10">
          {/* Left */}
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-5">
              About Doctor
            </h2>

            <p className="text-gray-600 leading-8">{doctor?.bio}</p>

            <div className="mt-8 space-y-5">
              <div className="flex justify-between border-b pb-3">
                <span className="font-semibold text-gray-700">
                  Qualification
                </span>

                <span>{doctor?.qualification}</span>
              </div>

              <div className="flex justify-between border-b pb-3">
                <span className="font-semibold text-gray-700">Hospital</span>

                <span>{doctor?.hospitalName}</span>
              </div>

              <div className="flex justify-between border-b pb-3">
                <span className="font-semibold text-gray-700">
                  Consultation Fee
                </span>

                <span className="text-green-600 font-semibold">
                  ₹ {doctor?.consultationFee}
                </span>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="bg-white rounded-3xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              Availability
            </h2>

            <div className="mb-8">
              <h3 className="font-semibold text-gray-700 mb-3">
                Available Days
              </h3>

              <div className="flex flex-wrap gap-3">
                {doctor?.availableDays?.map((day) => (
                  <span
                    key={day}
                    className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-medium"
                  >
                    {day}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <div className="flex justify-between border-b pb-3">
                <span className="font-semibold text-gray-700">
                  Working Hours
                </span>

                <span>
                  {doctor?.workingHours?.start} - {doctor?.workingHours?.end}
                </span>
              </div>

              <div className="flex justify-between border-b pb-3">
                <span className="font-semibold text-gray-700">Break Time</span>

                <span>
                  {doctor?.breakTime?.start} - {doctor?.breakTime?.end}
                </span>
              </div>

              <div className="flex justify-between border-b pb-3">
                <span className="font-semibold text-gray-700">
                  Appointment Slot
                </span>

                <span>{doctor?.timeSlot} Minutes</span>
              </div>
            </div>

            <button
              onClick={() => navigate(`/book/${doctor._id}`)}
              className="w-full mt-10 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl text-lg font-semibold transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Book Appointment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDetails;
