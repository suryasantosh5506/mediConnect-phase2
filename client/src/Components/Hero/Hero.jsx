import React, { useContext } from "react";
import { Link } from "react-router-dom";
import AuthContext from "../../Contexts/AuthContext/AuthContext";

const Hero = () => {
  const { isLoggedIn, user } = useContext(AuthContext);

  return (
    <section className="bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 text-white">
      <div className="max-w-7xl mx-auto px-8 py-24 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div>
          <span className="inline-block bg-white/20 px-4 py-2 rounded-full font-medium">
            🩺 Trusted Healthcare Platform
          </span>

          <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight mt-6">
            Your Health,
            <br />
            <span className="text-cyan-200">Our Priority.</span>
          </h1>

          <p className="mt-8 text-lg text-blue-100 leading-8 max-w-xl">
            Book appointments with experienced doctors, manage your healthcare,
            and connect with trusted medical professionals through one secure
            platform.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/doctors"
              className="bg-white text-blue-700 px-7 py-3 rounded-xl font-semibold shadow-lg hover:bg-gray-100 transition"
            >
              Explore Doctors
            </Link>

            {!isLoggedIn && (
              <Link
                to="/register"
                className="border-2 border-white px-7 py-3 rounded-xl font-semibold hover:bg-white hover:text-blue-700 transition"
              >
                Get Started
              </Link>
            )}

            {isLoggedIn && user?.role === "patient" && (
              <Link
                to="/my-appointments"
                className="border-2 border-white px-7 py-3 rounded-xl font-semibold hover:bg-white hover:text-blue-700 transition"
              >
                My Appointments
              </Link>
            )}

            {isLoggedIn && user?.role === "doctor" && (
              <Link
                to="/doctor/dashboard"
                className="border-2 border-white px-7 py-3 rounded-xl font-semibold hover:bg-white hover:text-blue-700 transition"
              >
                Dashboard
              </Link>
            )}

            {isLoggedIn && user?.role === "admin" && (
              <Link
                to="/admin/dashboard"
                className="border-2 border-white px-7 py-3 rounded-xl font-semibold hover:bg-white hover:text-blue-700 transition"
              >
                Dashboard
              </Link>
            )}
          </div>
        </div>

        {/* Right */}
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white text-gray-800 rounded-2xl p-8 shadow-xl">
            <h2 className="text-4xl font-bold text-blue-600">150+</h2>
            <p className="mt-2 font-medium">Verified Doctors</p>
          </div>

          <div className="bg-white text-gray-800 rounded-2xl p-8 shadow-xl">
            <h2 className="text-4xl font-bold text-blue-600">5000+</h2>
            <p className="mt-2 font-medium">Happy Patients</p>
          </div>

          <div className="bg-white text-gray-800 rounded-2xl p-8 shadow-xl">
            <h2 className="text-4xl font-bold text-blue-600">10K+</h2>
            <p className="mt-2 font-medium">Appointments</p>
          </div>

          <div className="bg-white text-gray-800 rounded-2xl p-8 shadow-xl">
            <h2 className="text-4xl font-bold text-blue-600">24×7</h2>
            <p className="mt-2 font-medium">Healthcare Support</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
