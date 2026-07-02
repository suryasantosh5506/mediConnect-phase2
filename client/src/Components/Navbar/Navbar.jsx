import React, { useContext } from "react";
import { Link, NavLink } from "react-router-dom";
import AuthContext from "../../Contexts/AuthContext/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, isLoggedIn, logout } = useContext(AuthContext);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const navLinkStyle = ({ isActive }) =>
    `px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
      isActive
        ? "text-blue-600 bg-blue-50"
        : "text-gray-700 hover:text-blue-600 hover:bg-blue-50"
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-md">
      <div className="flex items-center justify-between px-8 lg:px-14 h-20">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-3xl font-bold text-blue-600"
        >
          🩺
          <span>MediConnect</span>
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-3">
          {/* Guest Navigation */}
          {!isLoggedIn && (
            <>
              <NavLink to="/" className={navLinkStyle}>
                Home
              </NavLink>

              <NavLink to="/doctors" className={navLinkStyle}>
                Doctors
              </NavLink>

              <NavLink to="/login" className={navLinkStyle}>
                Login
              </NavLink>

              <NavLink
                to="/register"
                className="px-5 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-all duration-300"
              >
                Register
              </NavLink>
            </>
          )}

          {/* Patient Navigation */}
          {isLoggedIn && user?.role === "patient" && (
            <>
              <NavLink to="/" className={navLinkStyle}>
                Home
              </NavLink>

              <NavLink to="/doctors" className={navLinkStyle}>
                Doctors
              </NavLink>

              <NavLink to="/my-appointments" className={navLinkStyle}>
                My Appointments
              </NavLink>

              <NavLink to="/apply-doctor" className={navLinkStyle}>
                Apply Doctor
              </NavLink>

              <NavLink to="/profile" className={navLinkStyle}>
                Profile
              </NavLink>
            </>
          )}

          {/* Doctor Navigation */}
          {isLoggedIn && user?.role === "doctor" && (
            <>
              <NavLink to="/doctor/dashboard" className={navLinkStyle}>
                Dashboard
              </NavLink>

              <NavLink to="/doctor/appointments" className={navLinkStyle}>
                Appointments
              </NavLink>

              <NavLink to="/profile" className={navLinkStyle}>
                Profile
              </NavLink>
            </>
          )}

          {/* Admin Navigation */}
          {isLoggedIn && user?.role === "admin" && (
            <>
              <NavLink to="/admin/dashboard" className={navLinkStyle}>
                Dashboard
              </NavLink>

              <NavLink to="/admin/pending-doctors" className={navLinkStyle}>
                Pending Doctors
              </NavLink>

              <NavLink to="/admin/users" className={navLinkStyle}>
                Users
              </NavLink>
            </>
          )}

          {/* Logged-in User */}
          {isLoggedIn && (
            <>
              <div className="ml-6 flex items-center gap-3 border-l pl-6">
                <img
                  src={
                    user?.profileImage ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      user?.name || "User",
                    )}&background=2563eb&color=fff`
                  }
                  alt="Profile"
                  className="w-10 h-10 rounded-full object-cover border"
                />

                <div className="hidden lg:block">
                  <p className="text-sm text-gray-500">Welcome</p>
                  <p className="font-semibold">{user?.name}</p>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="ml-3 px-5 py-2 rounded-lg border border-red-500 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
