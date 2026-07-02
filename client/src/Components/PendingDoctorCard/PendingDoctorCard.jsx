import React from "react";

const PendingDoctorCard = ({ doctor, approveDoctor, rejectDoctor }) => {
  return (
    <div className="bg-white rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white p-6">
        <div className="flex items-center gap-5">
          <img
            src={
              doctor.user.profileImage ||
              "https://ui-avatars.com/api/?name=Doctor&background=2563eb&color=fff"
            }
            alt="Doctor"
            className="w-20 h-20 rounded-full border-4 border-white object-cover"
          />

          <div>
            <h2 className="text-2xl font-bold">Dr. {doctor.user.name}</h2>

            <p>{doctor.specialization}</p>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-6 space-y-5">
        <div className="grid md:grid-cols-2 gap-5">
          <div>
            <p className="text-gray-500 text-sm">Email</p>
            <p className="font-medium">{doctor.user.email}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Phone</p>
            <p className="font-medium">{doctor.user.phone}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Qualification</p>
            <p className="font-medium">{doctor.qualification}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Experience</p>
            <p className="font-medium">{doctor.yearsOfExperience} Years</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Hospital</p>
            <p className="font-medium">{doctor.hospitalName}</p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Consultation Fee</p>
            <p className="font-semibold text-green-600">
              ₹{doctor.consultationFee}
            </p>
          </div>
        </div>

        {/* Available Days */}
        <div>
          <p className="text-gray-500 text-sm mb-2">Available Days</p>

          <div className="flex flex-wrap gap-2">
            {doctor.availableDays.map((day) => (
              <span
                key={day}
                className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
              >
                {day}
              </span>
            ))}
          </div>
        </div>

        {/* Working Hours */}
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <p className="text-gray-500 text-sm">Working Hours</p>

            <p className="font-medium">
              {doctor.workingHours.start} - {doctor.workingHours.end}
            </p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Break Time</p>

            <p className="font-medium">
              {doctor.breakTime.start} - {doctor.breakTime.end}
            </p>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Time Slot</p>

            <p className="font-medium">{doctor.timeSlot} Minutes</p>
          </div>
        </div>

        {/* Bio */}
        <div>
          <p className="text-gray-500 text-sm mb-2">Professional Bio</p>

          <p className="bg-slate-100 p-4 rounded-xl text-gray-700 leading-7">
            {doctor.bio}
          </p>
        </div>

        {/* Status */}
        <div className="flex items-center justify-between">
          <div>
            <span className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-semibold">
              Pending Approval
            </span>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => approveDoctor(doctor._id)}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              Approve
            </button>

            <button
              onClick={() => rejectDoctor(doctor._id)}
              className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-xl font-semibold transition"
            >
              Reject
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PendingDoctorCard;
