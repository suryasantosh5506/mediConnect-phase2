import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
} from "react-router-dom";

import "./index.css";

import Layout from "./Layout/Layout";

import ShowAlertMessageProvider from "./Contexts/showAlertMessage/ShowAlertMessageProvider";
import AuthContextProvider from "./Contexts/AuthContext/AuthContextProvider";
import Unauthorized from "./Pages/Unauthorized/Unauthorized";
import ProtectedRoutes from "./Components/ProtectedRoutes/ProtectedRoutes";

import Home from "./Pages/Public/Home/Home";
import Login from "./Pages/Public/Login/Login";
import Register from "./Pages/Public/Register/Register";
import Doctors from "./Pages/Public/Doctors/Doctors";
import DoctorDetails from "./Pages/Public/DoctorDetails/DoctorDetails";
import BookAppointment from "./Pages/Patient/BookAppointment/BookAppointment";
import Profile from "./Pages/Patient/Profile/Profile";
import MyAppointments from "./Pages/Patient/MyAppointments/MyAppointments";
import ApplyDoctor from "./Pages/Patient/ApplyDoctor/ApplyDoctor";
import AppointmentDetails from "./Pages/Patient/AppointmentDetails/AppointmentDetails";

import DoctorDashboard from "./Pages/Doctor/DoctorDashboard/DoctorDashboard";
import DoctorAppointments from "./Pages/Doctor/DoctorAppointments/DoctorAppointments";

import AdminDashboard from "./Pages/Admin/AdminDashboard/AdminDashboard";
import PendingDoctors from "./Pages/Admin/PendingDoctors/PendingDoctors";
import Users from "./Pages/Admin/Users/Users";
import DoctorAppointmentDetails from "./Pages/Doctor/DoctorAppointmentDetails/DoctorAppointmentDetails";
import NotFound from "./Pages/Public/NotFound/NotFound";

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout />}>
      {/* Public Routes */}
      <Route index element={<Home />} />
      <Route path="login" element={<Login />} />
      <Route path="register" element={<Register />} />
      <Route path="doctors" element={<Doctors />} />
      <Route path="doctors/:id" element={<DoctorDetails />} />

      {/* Patient Routes */}
      <Route
        path="book/:doctorId"
        element={
          <ProtectedRoutes role="patient">
            <BookAppointment />
          </ProtectedRoutes>
        }
      />
      <Route
        path="profile"
        element={
          <ProtectedRoutes role="patient">
            <Profile />
          </ProtectedRoutes>
        }
      />

      <Route
        path="my-appointments"
        element={
          <ProtectedRoutes role="patient">
            <MyAppointments />
          </ProtectedRoutes>
        }
      />
      <Route
        path="my-appointments/:appointmentId"
        element={
          <ProtectedRoutes role="patient">
            <AppointmentDetails />
          </ProtectedRoutes>
        }
      />
      <Route
        path="apply-doctor"
        element={
          <ProtectedRoutes role="patient">
            <ApplyDoctor />
          </ProtectedRoutes>
        }
      />

      {/* Doctor Routes */}
      <Route
        path="doctor/dashboard"
        element={
          <ProtectedRoutes role="doctor">
            <DoctorDashboard />
          </ProtectedRoutes>
        }
      />
      <Route
        path="doctor/appointments"
        element={
          <ProtectedRoutes role="doctor">
            <DoctorAppointments />
          </ProtectedRoutes>
        }
      />
      <Route
        path="doctor/appointments/:appointmentId"
        element={
          <ProtectedRoutes role="doctor">
            <DoctorAppointmentDetails />
          </ProtectedRoutes>
        }
      />

      {/* Admin Routes */}
      <Route
        path="admin/dashboard"
        element={
          <ProtectedRoutes role="admin">
            <AdminDashboard />
          </ProtectedRoutes>
        }
      />
      <Route
        path="admin/pending-doctors"
        element={
          <ProtectedRoutes role="admin">
            <PendingDoctors />
          </ProtectedRoutes>
        }
      />
      <Route
        path="admin/users"
        element={
          <ProtectedRoutes role="admin">
            <Users />
          </ProtectedRoutes>
        }
      />

      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="*" element={<NotFound />} />
    </Route>,
  ),
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ShowAlertMessageProvider>
      <AuthContextProvider>
        <RouterProvider router={router} />
      </AuthContextProvider>
    </ShowAlertMessageProvider>
  </StrictMode>,
);
