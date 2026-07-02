import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

import ShowAlertMessageContext from "./../../../Contexts/showAlertMessage/ShowAlertMessageContext";
import AuthContext from "../../../Contexts/AuthContext/AuthContext";
import DoctorCard from "./../../../Components/DoctorCard/DoctorCard";

const BookAppointment = () => {
  const navigate = useNavigate();
  const { doctorId } = useParams();
  const { jwtToken } = useContext(AuthContext);
  const { showAlert } = useContext(ShowAlertMessageContext);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [reason, setReason] = useState("");
  const [doctor, setDoctor] = useState(null);
  const [intervals, setIntervals] = useState([]);

  useEffect(() => {
    const getDoctor = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/doctor/${doctorId}`,
        );

        setDoctor(response.data.data);
      } catch (err) {
        showAlert(
          "error",
          err.response?.data?.message || "Failed to fetch doctor.",
        );
      }
    };

    getDoctor();
  }, [doctorId]);

  const toMinutes = (time) => {
    const [hours, minutes] = time.split(":").map(Number);
    return hours * 60 + minutes;
  };

  const toTime = (minutes) => {
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;

    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
  };

  useEffect(() => {
    if (!doctor) return;

    const { workingHours, breakTime, timeSlot } = doctor;

    const start = toMinutes(workingHours.start);
    const end = toMinutes(workingHours.end);

    const breakStart = breakTime ? toMinutes(breakTime.start) : -1;

    const breakEnd = breakTime ? toMinutes(breakTime.end) : -1;

    const arr = [];

    let current = start;

    while (current + timeSlot <= end) {
      if (breakTime && current >= breakStart && current < breakEnd) {
        current = breakEnd;
        continue;
      }

      arr.push({
        time: toTime(current),
        booked: false,
        selected: false,
      });

      current += timeSlot;
    }

    setIntervals(arr);
  }, [doctor]);

  const applyAppointment = async () => {
    try {
      if (!appointmentDate || !selectedSlot || !reason.trim()) {
        showAlert("warning", "Please select date, time slot and enter reason.");
        return;
      }

      const response = await axios.post(
        "http://localhost:3000/api/appointments",
        {
          doctor: doctor._id,
          appointmentDate,
          appointmentTime: selectedSlot,
          reason,
        },
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        },
      );

      showAlert("success", response.data.message);

      setAppointmentDate("");
      setSelectedSlot("");
      setReason("");
      navigate(`/`);
    } catch (err) {
      showAlert(
        "error",
        err.response?.data?.message || "Failed to book appointment.",
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-10">
          Book Appointment
        </h1>

        <div className="grid lg:grid-cols-3 gap-10">
          {/* Left */}
          <div>
            {doctor && <DoctorCard doctor={doctor} />}

            <div className="mt-6 bg-white rounded-3xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-5">
                Availability
              </h2>

              <div className="mb-6">
                <h3 className="text-gray-700 font-semibold mb-3">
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

              <div className="space-y-4">
                <div className="flex justify-between border-b pb-3">
                  <span className="font-medium text-gray-700">
                    Working Hours
                  </span>

                  <span className="font-semibold">
                    {doctor?.workingHours?.start} - {doctor?.workingHours?.end}
                  </span>
                </div>

                <div className="flex justify-between border-b pb-3">
                  <span className="font-medium text-gray-700">Break Time</span>

                  <span className="font-semibold">
                    {doctor?.breakTime?.start} - {doctor?.breakTime?.end}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="font-medium text-gray-700">
                    Slot Duration
                  </span>

                  <span className="font-semibold">
                    {doctor?.timeSlot} Minutes
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right */}
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-8">
              Appointment Details
            </h2>

            {/* Date */}
            <div className="mb-8">
              <label className="block font-semibold mb-3">
                Appointment Date
              </label>

              <input
                type="date"
                value={appointmentDate}
                onChange={(e) => setAppointmentDate(e.target.value)}
                className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Slots */}
            <div className="mb-8">
              <label className="block font-semibold mb-4">
                Available Time Slots
              </label>

              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {intervals.map((slot) => (
                  <button
                    key={slot.time}
                    onClick={() => setSelectedSlot(slot.time)}
                    className={`py-3 rounded-xl font-medium transition
                      ${
                        selectedSlot === slot.time
                          ? "bg-blue-600 text-white"
                          : "bg-blue-100 text-blue-700 hover:bg-blue-600 hover:text-white"
                      }`}
                  >
                    {slot.time}
                  </button>
                ))}
              </div>
            </div>

            {/* Reason */}
            <div className="mb-8">
              <label className="block font-semibold mb-3">
                Reason for Visit
              </label>

              <textarea
                rows="5"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Describe your health concern..."
                className="w-full border rounded-xl px-4 py-3 resize-none outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Summary */}
            <div className="bg-slate-100 rounded-2xl p-6 mb-8">
              <h3 className="text-2xl font-bold mb-4">Appointment Summary</h3>

              <div className="space-y-3">
                <div className="flex justify-between">
                  <span>Doctor</span>

                  <div className="flex justify-between">
                    <span>Date:</span>

                    <span className="font-semibold">
                      {appointmentDate || "Not Selected"}
                    </span>
                  </div>

                  <span>Dr. {doctor?.user?.name}</span>
                </div>

                <div className="flex justify-between">
                  <span>Selected Time</span>

                  <span className="font-semibold">
                    {selectedSlot || "Not Selected"}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Consultation Fee</span>

                  <span className="text-green-600 font-semibold">
                    ₹{doctor?.consultationFee}
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={applyAppointment}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl text-lg font-semibold transition"
            >
              Book Appointment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment;
