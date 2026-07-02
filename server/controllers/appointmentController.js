const User = require("./../models/userModel");
const Doctor = require("./../models/doctorModel");
const Appointment = require("./../models/appointmentModel");
const validateAppointment = require("./../validators/createAppointmentValidator");
const mongoose = require("mongoose");

const createAppointment = async (req, res) => {
  try {
    const { error, value } = validateAppointment.validate(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details.map((err) => err.message),
      });
    }

    const patient = req.user._id;
    const { doctor, appointmentDate, appointmentTime } = value;

    if (!mongoose.Types.ObjectId.isValid(doctor)) {
      return res.status(400).json({
        success: false,
        message: "Invalid doctor ID.",
      });
    }

    const existingDoctor = await Doctor.findOne({
      _id: doctor,
      status: "Approved",
    });

    if (!existingDoctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found.",
      });
    }

    const { workingHours, breakTime } = existingDoctor;

    if (
      appointmentTime < workingHours.start ||
      appointmentTime >= workingHours.end
    ) {
      return res.status(400).json({
        success: false,
        message: "Selected time is outside the doctor's working hours.",
      });
    }

    if (
      breakTime &&
      appointmentTime >= breakTime.start &&
      appointmentTime < breakTime.end
    ) {
      return res.status(400).json({
        success: false,
        message: "Doctor is unavailable during the selected break time.",
      });
    }

    const existingAppointment = await Appointment.findOne({
      doctor,
      appointmentDate,
      appointmentTime,
      status: {
        $in: ["Pending", "Approved"],
      },
    });

    if (existingAppointment) {
      return res.status(409).json({
        success: false,
        message: "This appointment slot is already booked.",
      });
    }

    const appointment = new Appointment({
      ...value,
      patient,
    });

    await appointment.save();

    return res.status(201).json({
      success: true,
      message: "Appointment booked successfully.",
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

const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      patient: req.user._id,
    })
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

const cancelAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment ID.",
      });
    }

    const appointment = await Appointment.findById(id).populate("patient");

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found.",
      });
    }

    if (appointment.patient._id.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to cancel this appointment.",
      });
    }

    if (appointment.status !== "Pending" && appointment.status !== "Approved") {
      return res.status(400).json({
        success: false,
        message: "This appointment cannot be cancelled.",
      });
    }

    appointment.status = "Cancelled";
    appointment.cancelledBy = "User";

    await appointment.save();

    return res.status(200).json({
      success: true,
      message: "Appointment cancelled successfully.",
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

const getAppointmentById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment ID.",
      });
    }

    const appointment = await Appointment.findById(id)
      .populate("patient", "name email phone profileImage")
      .populate({
        path: "doctor",
        populate: {
          path: "user",
          select: "name email phone profileImage",
        },
      });

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found.",
      });
    }

    const isPatient =
      appointment.patient._id.toString() === req.user._id.toString();

    const isDoctor =
      appointment.doctor.user._id.toString() === req.user._id.toString();

    if (!isPatient && !isDoctor) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to view this appointment.",
      });
    }

    return res.status(200).json({
      success: true,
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
  createAppointment,
  getMyAppointments,
  cancelAppointment,
  getAppointmentById,
};
