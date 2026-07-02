import React, { useContext, useState } from "react";
import ShowAlertMessageContext from "../../../Contexts/showAlertMessage/ShowAlertMessageContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();
  const { showAlert } = useContext(ShowAlertMessageContext);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!name.trim() || !email.trim() || !phone.trim() || !password.trim()) {
        showAlert("warning", "All fields are required.");
        return;
      }

      await axios.post("http://localhost:3000/api/auth/register", {
        name,
        email,
        phone,
        password,
      });

      showAlert("success", "Registration successful. Please login.");

      setName("");
      setEmail("");
      setPhone("");
      setPassword("");

      navigate("/login");
    } catch (err) {
      showAlert(
        "error",
        err.response?.data?.message || "Something went wrong.",
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-cyan-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">
        {/* Left Side */}
        <div className="hidden md:flex flex-col justify-center bg-gradient-to-br from-blue-700 to-cyan-500 text-white p-12">
          <h1 className="text-5xl font-extrabold mb-6">Join MediConnect</h1>

          <p className="text-lg leading-8 text-blue-100">
            Create your account to connect with trusted doctors, book
            appointments, and manage your healthcare journey securely.
          </p>

          <div className="mt-10 space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">✔</span>
              <p>Verified healthcare professionals</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-2xl">✔</span>
              <p>Book appointments in seconds</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-2xl">✔</span>
              <p>Secure & private medical records</p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <h2 className="text-4xl font-bold text-gray-800">Create Account</h2>

          <p className="text-gray-500 mt-2 mb-8">
            Register to start using MediConnect.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition-all duration-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-200"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition-all duration-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-200"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Phone Number
              </label>

              <input
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition-all duration-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-200"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Password
              </label>

              <input
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition-all duration-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-200"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 transition-all duration-300 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl"
            >
              Create Account
            </button>

            <p className="text-center text-gray-600">
              Already have an account?{" "}
              <span
                onClick={() => navigate("/login")}
                className="text-blue-600 font-semibold cursor-pointer hover:underline"
              >
                Login
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
