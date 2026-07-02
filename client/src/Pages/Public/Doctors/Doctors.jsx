import React, { useContext, useEffect, useState } from "react";
import axios from "axios";

import ShowAlertMessageContext from "../../../Contexts/showAlertMessage/ShowAlertMessageContext";
import DoctorCard from "../../../Components/DoctorCard/DoctorCard";

const Doctors = () => {
  const { showAlert } = useContext(ShowAlertMessageContext);

  const [doctors, setDoctors] = useState([]);
  const [search, setSearch] = useState("");
  const [specialization, setSpecialization] = useState("");

  useEffect(() => {
    const getDoctors = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/doctor");

        setDoctors(response.data.doctors);
      } catch (err) {
        showAlert(
          "error",
          err.response?.data?.message || "Failed to fetch doctors.",
        );
      }
    };

    getDoctors();
  }, []);

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSpecialization =
      specialization === "" || doctor.specialization === specialization;

    const matchesSearch = doctor.user.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesSpecialization && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-8">
        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900">Find Your Doctor</h1>

          <p className="text-gray-600 mt-4 text-lg">
            Choose from our experienced and verified healthcare professionals.
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-10 flex flex-col md:flex-row gap-5">
          <input
            type="text"
            placeholder="Search doctor..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 border border-gray-300 rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            value={specialization}
            onChange={(e) => setSpecialization(e.target.value)}
            className="border border-gray-300 rounded-xl px-5 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Specializations</option>
            <option>General Physician</option>
            <option>Cardiologist</option>
            <option>Dermatologist</option>
            <option>Dentist</option>
            <option>Neurologist</option>
            <option>Orthopedic</option>
            <option>Pediatrician</option>
            <option>Psychiatrist</option>
            <option>Gynecologist</option>
            <option>ENT Specialist</option>
            <option>Ophthalmologist</option>
            <option>Urologist</option>
          </select>
        </div>

        {/* Doctors */}
        {filteredDoctors.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-md py-20 text-center">
            <h2 className="text-3xl font-bold text-gray-700">
              No Doctors Found
            </h2>

            <p className="text-gray-500 mt-3">
              Try changing the search or specialization.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredDoctors.map((doctor) => (
              <DoctorCard key={doctor._id} doctor={doctor} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Doctors;
