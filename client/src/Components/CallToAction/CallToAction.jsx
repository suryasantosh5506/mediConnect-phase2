import React, { useContext } from "react";
import { Link } from "react-router-dom";
import AuthContext from "../../Contexts/AuthContext/AuthContext";

const CallToAction = () => {
  const { user, isLoggedIn } = useContext(AuthContext);

  const patient = user?.role === "patient";
  const doctor = user?.role === "doctor";
  const admin = user?.role === "admin";

  return (
    <section className="py-20 bg-gradient-to-r from-blue-700 via-blue-600 to-cyan-500 text-white">
      <div className="max-w-6xl mx-auto px-8 text-center">
        {!isLoggedIn ? (
          <>
            <h2 className="text-5xl font-bold mb-6">Ready to Get Started?</h2>

            <p className="text-xl text-blue-100 max-w-3xl mx-auto leading-8">
              Join thousands of patients who trust MediConnect for seamless
              appointment booking and quality healthcare.
            </p>

            <div className="mt-10 flex justify-center gap-5 flex-wrap">
              <Link
                to="/register"
                className="bg-white text-blue-700 font-semibold px-8 py-4 rounded-xl shadow-lg hover:bg-gray-100 transition"
              >
                Register Now
              </Link>

              <Link
                to="/login"
                className="border-2 border-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-blue-700 transition"
              >
                Login
              </Link>
            </div>
          </>
        ) : (
          <>
            <h2 className="text-5xl font-bold">
              Welcome Back, {user?.name}! 👋
            </h2>

            <p className="text-xl mt-6 text-blue-100">
              {patient &&
                "Book your next appointment with trusted healthcare professionals."}

              {doctor &&
                "Manage appointments and provide excellent patient care."}

              {admin &&
                "Monitor doctors, users, and keep the platform running smoothly."}
            </p>

            <div className="mt-10">
              {patient && (
                <Link
                  to="/doctors"
                  className="bg-white text-blue-700 font-semibold px-8 py-4 rounded-xl shadow-lg hover:bg-gray-100 transition"
                >
                  Explore Doctors
                </Link>
              )}

              {doctor && (
                <Link
                  to="/doctor/dashboard"
                  className="bg-white text-blue-700 font-semibold px-8 py-4 rounded-xl shadow-lg hover:bg-gray-100 transition"
                >
                  Doctor Dashboard
                </Link>
              )}

              {admin && (
                <Link
                  to="/admin/dashboard"
                  className="bg-white text-blue-700 font-semibold px-8 py-4 rounded-xl shadow-lg hover:bg-gray-100 transition"
                >
                  Admin Dashboard
                </Link>
              )}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default CallToAction;
