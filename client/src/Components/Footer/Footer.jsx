import React from "react";
import { Link } from "react-router-dom";
import {
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
  FaInstagram,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-8 py-14 grid lg:grid-cols-4 md:grid-cols-2 gap-10">
        {/* Brand */}
        <div>
          <h2 className="text-3xl font-bold text-white mb-4">🩺 MediConnect</h2>

          <p className="leading-7 text-gray-400">
            Your trusted healthcare companion. Find experienced doctors,
            schedule appointments effortlessly, and manage your health with
            confidence.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-5">Quick Links</h3>

          <ul className="space-y-3">
            <li>
              <Link to="/" className="hover:text-blue-400 transition">
                Home
              </Link>
            </li>

            <li>
              <Link to="/doctors" className="hover:text-blue-400 transition">
                Doctors
              </Link>
            </li>

            <li>
              <Link to="/login" className="hover:text-blue-400 transition">
                Login
              </Link>
            </li>

            <li>
              <Link to="/register" className="hover:text-blue-400 transition">
                Register
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-5">Contact</h3>

          <div className="space-y-4">
            <p className="flex items-center gap-3">
              <FaPhoneAlt className="text-blue-400" />
              +91 98765 43210
            </p>

            <p className="flex items-center gap-3">
              <FaEnvelope className="text-blue-400" />
              support@mediconnect.com
            </p>

            <p className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-blue-400" />
              Hyderabad, India
            </p>
          </div>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-5">Follow Us</h3>

          <div className="flex gap-4">
            <a
              href="#"
              className="w-11 h-11 rounded-full bg-slate-800 hover:bg-blue-600 flex items-center justify-center transition"
            >
              <FaFacebookF />
            </a>

            <a
              href="#"
              className="w-11 h-11 rounded-full bg-slate-800 hover:bg-blue-500 flex items-center justify-center transition"
            >
              <FaTwitter />
            </a>

            <a
              href="#"
              className="w-11 h-11 rounded-full bg-slate-800 hover:bg-blue-700 flex items-center justify-center transition"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="#"
              className="w-11 h-11 rounded-full bg-slate-800 hover:bg-pink-600 flex items-center justify-center transition"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-8 py-5 flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} MediConnect. All Rights Reserved.
          </p>

          <div className="flex gap-6 text-sm">
            <Link to="#" className="hover:text-blue-400 transition">
              Privacy Policy
            </Link>

            <Link to="#" className="hover:text-blue-400 transition">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
