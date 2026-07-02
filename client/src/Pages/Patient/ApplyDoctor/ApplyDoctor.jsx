import React, { useContext, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import AuthContext from "../../../Contexts/AuthContext/AuthContext";
import ShowAlertMessageContext from "../../../Contexts/showAlertMessage/ShowAlertMessageContext";

const ApplyDoctor = () => {
  const navigate = useNavigate();

  const { jwtToken } = useContext(AuthContext);
  const { showAlert } = useContext(ShowAlertMessageContext);

  const specializationOptions = [
    "General Physician",
    "Cardiologist",
    "Dermatologist",
    "Dentist",
    "Neurologist",
    "Orthopedic",
    "Pediatrician",
    "Psychiatrist",
    "Gynecologist",
    "ENT Specialist",
    "Ophthalmologist",
    "Urologist",
  ];

  const qualificationOptions = [
    "MBBS",
    "MD",
    "MS",
    "DM",
    "MCh",
    "BDS",
    "MDS",
    "DNB",
  ];

  const availableDaysOptions = [
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
    "Sunday",
  ];

  const [specialization, setSpecialization] = useState("");
  const [qualification, setQualification] = useState("");
  const [yearsOfExperience, setYearsOfExperience] = useState("");
  const [hospitalName, setHospitalName] = useState("");
  const [consultationFee, setConsultationFee] = useState("");
  const [bio, setBio] = useState("");

  const [availableDays, setAvailableDays] = useState([]);

  const [workingHours, setWorkingHours] = useState({
    start: "09:00",
    end: "17:00",
  });

  const [breakTime, setBreakTime] = useState({
    start: "12:00",
    end: "13:00",
  });

  const [timeSlot, setTimeSlot] = useState(30);

  const toggleDay = (day) => {
    if (availableDays.includes(day)) {
      setAvailableDays(availableDays.filter((d) => d !== day));
    } else {
      setAvailableDays([...availableDays, day]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (
        !specialization ||
        !qualification ||
        !hospitalName.trim() ||
        availableDays.length === 0
      ) {
        showAlert("warning", "Please fill all required fields.");
        return;
      }

      if (yearsOfExperience < 0) {
        showAlert("warning", "Years of experience cannot be negative.");
        return;
      }

      if (consultationFee <= 0) {
        showAlert("warning", "Consultation fee must be greater than zero.");
        return;
      }

      await axios.post(
        "http://localhost:3000/api/doctor/apply",
        {
          specialization,
          qualification,
          yearsOfExperience,
          hospitalName,
          consultationFee,
          bio: bio.trim(),
          availableDays,
          workingHours,
          breakTime,
          timeSlot,
        },
        {
          headers: {
            Authorization: `Bearer ${jwtToken}`,
          },
        },
      );

      showAlert("success", "Doctor application submitted successfully.");

      navigate("/");
    } catch (err) {
      showAlert(
        "error",
        err.response?.data?.message || "Failed to submit application.",
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12">
      <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-10">
        <h1 className="text-4xl font-bold text-center text-gray-800">
          Become a Doctor
        </h1>

        <p className="text-center text-gray-500 mt-3 mb-10">
          Complete the application below to join MediConnect.
        </p>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Professional Details */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="font-semibold mb-2 block">Specialization</label>

              <select
                value={specialization}
                onChange={(e) => setSpecialization(e.target.value)}
                className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Specialization</option>

                {specializationOptions.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-semibold mb-2 block">Qualification</label>

              <select
                value={qualification}
                onChange={(e) => setQualification(e.target.value)}
                className="w-full border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Select Qualification</option>

                {qualificationOptions.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="font-semibold mb-2 block">
                Experience (Years)
              </label>

              <input
                type="number"
                value={yearsOfExperience}
                onChange={(e) => setYearsOfExperience(e.target.value)}
                className="w-full border rounded-xl px-4 py-3"
              />
            </div>

            <div>
              <label className="font-semibold mb-2 block">
                Consultation Fee
              </label>

              <input
                type="number"
                value={consultationFee}
                onChange={(e) => setConsultationFee(e.target.value)}
                className="w-full border rounded-xl px-4 py-3"
              />
            </div>

            <div className="md:col-span-2">
              <label className="font-semibold mb-2 block">Hospital Name</label>

              <input
                type="text"
                value={hospitalName}
                onChange={(e) => setHospitalName(e.target.value)}
                className="w-full border rounded-xl px-4 py-3"
              />
            </div>
          </div>

          {/* Available Days */}
          <div>
            <label className="font-semibold mb-4 block">Available Days</label>

            <div className="flex flex-wrap gap-3">
              {availableDaysOptions.map((day) => (
                <button
                  type="button"
                  key={day}
                  onClick={() => toggleDay(day)}
                  className={`px-5 py-2 rounded-full transition font-medium ${
                    availableDays.includes(day)
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 hover:bg-gray-300"
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          {/* Time */}
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <label className="font-semibold block mb-2">Working Start</label>

              <input
                type="time"
                value={workingHours.start}
                onChange={(e) =>
                  setWorkingHours({
                    ...workingHours,
                    start: e.target.value,
                  })
                }
                className="w-full border rounded-xl px-4 py-3"
              />
            </div>

            <div>
              <label className="font-semibold block mb-2">Working End</label>

              <input
                type="time"
                value={workingHours.end}
                onChange={(e) =>
                  setWorkingHours({
                    ...workingHours,
                    end: e.target.value,
                  })
                }
                className="w-full border rounded-xl px-4 py-3"
              />
            </div>

            <div>
              <label className="font-semibold block mb-2">
                Appointment Slot
              </label>

              <select
                value={timeSlot}
                onChange={(e) => setTimeSlot(Number(e.target.value))}
                className="w-full border rounded-xl px-4 py-3"
              >
                <option value={15}>15 Minutes</option>
                <option value={20}>20 Minutes</option>
                <option value={30}>30 Minutes</option>
                <option value={45}>45 Minutes</option>
                <option value={60}>60 Minutes</option>
              </select>
            </div>
          </div>

          {/* Break */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="font-semibold block mb-2">Break Start</label>

              <input
                type="time"
                value={breakTime.start}
                onChange={(e) =>
                  setBreakTime({
                    ...breakTime,
                    start: e.target.value,
                  })
                }
                className="w-full border rounded-xl px-4 py-3"
              />
            </div>

            <div>
              <label className="font-semibold block mb-2">Break End</label>

              <input
                type="time"
                value={breakTime.end}
                onChange={(e) =>
                  setBreakTime({
                    ...breakTime,
                    end: e.target.value,
                  })
                }
                className="w-full border rounded-xl px-4 py-3"
              />
            </div>
          </div>

          {/* Bio */}
          <div>
            <label className="font-semibold block mb-2">Professional Bio</label>

            <textarea
              rows="5"
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell patients about yourself..."
              className="w-full border rounded-xl px-4 py-3 resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 transition text-white font-semibold py-4 rounded-xl text-lg"
          >
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
};

export default ApplyDoctor;
