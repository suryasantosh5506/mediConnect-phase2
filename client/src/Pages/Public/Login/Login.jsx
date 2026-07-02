import React, { useContext, useState } from "react";
import ShowAlertMessageContext from "../../../Contexts/showAlertMessage/ShowAlertMessageContext";
import AuthContext from "../../../Contexts/AuthContext/AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const Login = () => {
  const { showAlert } = useContext(ShowAlertMessageContext);
  const { login } = useContext(AuthContext);

  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!email.trim() || !password.trim()) {
        showAlert("warning", "All fields are required.");
        return;
      }
      const response = await axios.post(
        "http://localhost:3000/api/auth/login",
        { email, password },
      );
      login(response.data.user, response.data.token);
      setEmail("");
      setPassword("");
      navigate("/");
      showAlert("success", "Login successful.");
    } catch (err) {
      showAlert(
        "error",
        err.response?.data?.message || "Something went wrong.",
      );
      setEmail("");
      setPassword("");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-cyan-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">
        {/* Left Side */}
        <div className="hidden md:flex flex-col justify-center bg-gradient-to-br from-blue-700 to-cyan-500 text-white p-12">
          <h1 className="text-5xl font-extrabold mb-6">MediConnect</h1>

          <p className="text-lg leading-8 text-blue-100">
            Book appointments with trusted doctors, manage your medical records,
            and receive quality healthcare anytime, anywhere.
          </p>

          <div className="mt-10 space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">✔</span>
              <p>Find experienced doctors</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-2xl">✔</span>
              <p>Easy appointment booking</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-2xl">✔</span>
              <p>Secure healthcare platform</p>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="p-8 md:p-12 flex flex-col justify-center">
          <h2 className="text-4xl font-bold text-gray-800">Welcome Back 👋</h2>

          <p className="text-gray-500 mt-2 mb-8">
            Login to continue to your account.
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Email Address
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition-all duration-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-200"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter your password"
                className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition-all duration-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-200"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 transition-all duration-300 text-white font-semibold py-3 rounded-xl shadow-lg hover:shadow-xl"
            >
              Login
            </button>

            <p className="text-center text-gray-600">
              Don't have an account?{" "}
              <span
                onClick={() => navigate("/register")}
                className="text-blue-600 font-semibold cursor-pointer hover:underline"
              >
                Register
              </span>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Login;
