const User = require("./../models/userModel");
const Doctor = require("./../models/doctorModel");
const Appointment = require("./../models/appointmentModel");
const createDoctorValidator = require("./../validators/createDoctorValidator");
const mongoose = require("mongoose");
const Joi = require("joi");

const applyDoctor = async (req, res) => {
  try {
    const { error, value } = createDoctorValidator.validate(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details.map((err) => err.message),
      });
    }

    const existingDoctor = await Doctor.findOne({
      user: req.user._id,
    });

    if (existingDoctor) {
      return res.status(409).json({
        success: false,
        message: "Doctor profile already exists.",
      });
    }

    const newDoctor = new Doctor({
      ...value,
      user: req.user._id,
    });

    await newDoctor.save();

    return res.status(201).json({
      success: true,
      message: "Doctor application submitted successfully.",
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const getDoctorDashboard = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({ user: req.user._id }).populate(
      "user",
      "name email profileImage",
    );

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found.",
      });
    }

    const totalAppointments = await Appointment.countDocuments({
      doctor: doctor._id,
    });

    const pendingAppointments = await Appointment.countDocuments({
      doctor: doctor._id,
      status: "Pending",
    });

    const approvedAppointments = await Appointment.countDocuments({
      doctor: doctor._id,
      status: "Approved",
    });

    const completedAppointments = await Appointment.countDocuments({
      doctor: doctor._id,
      status: "Completed",
    });

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const todaysAppointments = await Appointment.countDocuments({
      doctor: doctor._id,
      appointmentDate: {
        $gte: today,
        $lt: tomorrow,
      },
    });

    return res.status(200).json({
      success: true,
      data: {
        doctor,
        totalAppointments,
        pendingAppointments,
        approvedAppointments,
        completedAppointments,
        todaysAppointments,
      },
    });
  } catch (err) {
    console.log(err);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error.",
    });
  }
};

const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find({
      status: "Approved",
    }).populate("user", "name email profileImage");

    return res.status(200).json({
      success: true,
      doctors,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const getDoctor = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid doctor ID.",
      });
    }

    const doctor = await Doctor.findById(id).populate(
      "user",
      "name email phone profileImage",
    );

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: doctor,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const updateDoctor = async (req, res) => {
  try {
    const { error, value } = createDoctorValidator.validate(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details.map((err) => err.message),
      });
    }

    const updatedDoctor = await Doctor.findOneAndUpdate(
      { user: req.user._id },
      value,
      {
        new: true,
        runValidators: true,
      },
    );

    if (!updatedDoctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor profile not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Doctor profile updated successfully.",
      data: updatedDoctor,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const approveDoctor = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid doctor ID.",
      });
    }

    const updatedDoctor = await Doctor.findByIdAndUpdate(
      id,
      { status: "Approved" },
      { new: true, runValidators: true },
    );

    if (!updatedDoctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor application not found.",
      });
    }

    await User.findByIdAndUpdate(updatedDoctor.user, {
      role: "doctor",
    });

    return res.status(200).json({
      success: true,
      message: "Doctor application approved successfully.",
      data: updatedDoctor,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const rejectDoctor = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid doctor ID.",
      });
    }

    const updatedDoctor = await Doctor.findByIdAndUpdate(
      id,
      { status: "Rejected" },
      { new: true, runValidators: true },
    );

    if (!updatedDoctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor application not found.",
      });
    }

    await User.findByIdAndUpdate(updatedDoctor.user, {
      role: "patient",
    });

    return res.status(200).json({
      success: true,
      message: "Doctor application rejected.",
      data: updatedDoctor,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const getMyAppointments = async (req, res) => {
  try {
    const doctor = await Doctor.findOne({
      user: req.user._id,
    });

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found.",
      });
    }

    const appointments = await Appointment.find({
      doctor: doctor._id,
    })
      .populate("patient", "name email phone profileImage")
      .populate({
        path: "doctor",
        populate: {
          path: "user",
          select: "name profileImage",
        },
      })
      .sort({ appointmentDate: -1 });

    return res.status(200).json({
      success: true,
      data: appointments,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const acceptAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment ID.",
      });
    }

    const appointment = await Appointment.findById(id).populate("doctor");

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found.",
      });
    }

    if (appointment.doctor.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this appointment.",
      });
    }

    if (appointment.status !== "Pending") {
  return res.status(400).json({
    success: false,
    message: `Cannot approve an appointment with status: ${appointment.status}.`,
  });
}

    appointment.status = "Approved";
    await appointment.save();

    return res.status(200).json({
      success: true,
      message: "Appointment approved successfully.",
      data: appointment,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const rejectAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment ID.",
      });
    }

    const appointment = await Appointment.findById(id).populate("doctor");

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found.",
      });
    }

    if (appointment.doctor.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this appointment.",
      });
    }

    if (appointment.status !== "Pending") {
      return res.status(400).json({
        success: false,
        message: "Only pending appointments can be rejected.",
      });
    }

    appointment.status = "Rejected";
    appointment.cancelledBy = "Doctor";
    await appointment.save();

    return res.status(200).json({
      success: true,
      message: "Appointment rejected successfully.",
      data: appointment,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Internal server error.",
    });
  }
};

const completeAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment ID.",
      });
    }

    const appointment = await Appointment.findById(id).populate("doctor");

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found.",
      });
    }

    if (appointment.doctor.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this appointment.",
      });
    }

    if (appointment.status !== "Approved") {
      return res.status(400).json({
        success: false,
        message: "Only approved appointments can be marked as completed.",
      });
    }

    appointment.status = "Completed";
    await appointment.save();

    return res.status(200).json({
      success: true,
      message: "Appointment marked as completed.",
      data: appointment,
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
  applyDoctor,
  getDoctorDashboard,
  getAllDoctors,
  getDoctor,
  updateDoctor,
  approveDoctor,
  rejectDoctor,
  getMyAppointments,
  acceptAppointment,
  rejectAppointment,
  completeAppointment,
};
