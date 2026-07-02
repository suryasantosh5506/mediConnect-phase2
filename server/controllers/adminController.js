const User = require("../models/userModel");
const Doctor = require("../models/doctorModel");
const Appointment = require("../models/appointmentModel");

const getPendingDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find({
      status: "Pending",
    }).populate("user", "name email phone profileImage");

    return res.status(200).json({
      success: true,
      data: doctors,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ role: { $ne: "admin" } }).select(
      "-password",
    );

    return res.status(200).json({
      success: true,
      data: users,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const getDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();

    const approvedDoctors = await Doctor.countDocuments({
      status: "Approved",
    });

    const pendingApplications = await Doctor.countDocuments({
      status: "Pending",
    });

    const rejectedDoctors = await Doctor.countDocuments({
      status: "Rejected",
    });

    const totalAppointments = await Appointment.countDocuments();

    const pendingAppointments = await Appointment.countDocuments({
      status: "Pending",
    });

    const approvedAppointments = await Appointment.countDocuments({
      status: "Approved",
    });

    const completedAppointments = await Appointment.countDocuments({
      status: "Completed",
    });

    const cancelledAppointments = await Appointment.countDocuments({
      status: "Cancelled",
    });

    return res.status(200).json({
      success: true,
      data: {
        totalUsers,
        approvedDoctors,
        pendingApplications,
        rejectedDoctors,
        totalAppointments,
        pendingAppointments,
        approvedAppointments,
        completedAppointments,
        cancelledAppointments,
      },
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

module.exports = {
  getPendingDoctors,
  getAllUsers,
  getDashboard,
};
