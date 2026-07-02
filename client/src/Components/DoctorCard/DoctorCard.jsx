import React from "react";
import { Link } from "react-router-dom";

const DoctorCard = ({ doctor }) => {
  return (
    <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden border border-gray-100">
      {/* Top */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-500 h-24 relative">
        <div className="absolute left-1/2 -bottom-10 -translate-x-1/2">
          <div className="w-20 h-20 rounded-full bg-white border-4 border-white shadow-lg flex items-center justify-center text-3xl font-bold text-blue-600">
            {doctor.user?.name?.charAt(0).toUpperCase()}
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="pt-14 px-6 pb-6 text-center">
        <h2 className="text-2xl font-bold text-gray-800">
          Dr. {doctor.user?.name}
        </h2>

        <p className="mt-2 text-blue-600 font-semibold">
          {doctor.specialization}
        </p>

        <div className="mt-6 space-y-3 text-gray-600">
          <div className="flex justify-between">
            <span>Experience</span>
            <span className="font-semibold">
              {doctor.yearsOfExperience} Years
            </span>
          </div>

          <div className="flex justify-between">
            <span>Qualification</span>
            <span className="font-semibold">{doctor.qualification}</span>
          </div>

          <div className="flex justify-between">
            <span>Consultation</span>
            <span className="font-semibold text-green-600">
              ₹{doctor.consultationFee}
            </span>
          </div>

          <div className="flex justify-between">
            <span>Rating</span>
            <span className="font-semibold text-yellow-500">
              ⭐ {doctor.averageRating.toFixed(1)}
            </span>
          </div>
        </div>

        <div className="mt-6">
          <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-semibold">
            Available
          </span>
        </div>

        <Link
          to={`/doctors/${doctor._id}`}
          className="block mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition-all duration-300"
        >
          View Profile
        </Link>
      </div>
    </div>
  );
};

export default DoctorCard;
