const User = require("./../models/userModel");
const Doctor = require("./../models/doctorModel");
const Appointment = require("./../models/appointmentModel");
const validateAppointment = require("./../validators/createAppointmentValidator");
const mongoose = require("mongoose");



const createAppointment = async (req, res) => {
  try {
    // 1. Validate request body
    const { error, value } = validateAppointment.validate(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details.map((err) => err.message),
      });
    }

    const patient = req.user._id;
    const { doctor, appointmentDate, appointmentTime } = value;

    // 2. Validate doctor ID
    if (!mongoose.Types.ObjectId.isValid(doctor)) {
      return res.status(400).json({
        success: false,
        message: "Invalid doctor ID.",
      });
    }

    // 3. Find an approved doctor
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

    // 4. Validate appointment date
    const selectedDate = new Date(appointmentDate);

    if (Number.isNaN(selectedDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment date.",
      });
    }

    // Get current date and time in IST
    const now = new Date();

    const parts = Object.fromEntries(
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hourCycle: "h23",
      })
        .formatToParts(now)
        .map((part) => [part.type, part.value])
    );

    const todayKey = `${parts.year}-${parts.month}-${parts.day}`;

    // Extract requested calendar date
    const requestedDateKey =
      selectedDate.toISOString().slice(0, 10);

    // 5. Reject past appointment dates
    if (requestedDateKey < todayKey) {
      return res.status(400).json({
        success: false,
        message: "You cannot book an appointment for a past date.",
      });
    }

    // 6. Check doctor's available weekdays
    const dayName = selectedDate.toLocaleDateString("en-US", {
      weekday: "long",
      timeZone: "UTC",
    });

    if (!existingDoctor.availableDays.includes(dayName)) {
      return res.status(400).json({
        success: false,
        message: `Doctor is not available on ${dayName}.`,
      });
    }

    // 7. Convert HH:mm into minutes
    const toMinutes = (time) => {
      const match = /^([01]\d|2[0-3]):([0-5]\d)$/.exec(time);

      if (!match) return null;

      return Number(match[1]) * 60 + Number(match[2]);
    };

    const appointmentStart = toMinutes(appointmentTime);

    const workingStart = toMinutes(existingDoctor.workingHours.start);
    const workingEnd = toMinutes(existingDoctor.workingHours.end);

    if (
      appointmentStart === null ||
      workingStart === null ||
      workingEnd === null ||
      !Number.isFinite(existingDoctor.timeSlot) ||
      existingDoctor.timeSlot <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid appointment time or doctor schedule.",
      });
    }

    // 8. Reject past appointment times on the current day
    const currentMinutes =
      Number(parts.hour) * 60 + Number(parts.minute);

    if (
      requestedDateKey === todayKey &&
      appointmentStart <= currentMinutes
    ) {
      return res.status(400).json({
        success: false,
        message: "You cannot book an appointment for a past time.",
      });
    }

    // 9. Calculate appointment end time
    const appointmentEnd =
      appointmentStart + existingDoctor.timeSlot;

    // 10. Check complete appointment fits working hours
    if (
      appointmentStart < workingStart ||
      appointmentEnd > workingEnd
    ) {
      return res.status(400).json({
        success: false,
        message: "Appointment must fit within doctor's working hours.",
      });
    }

    // 11. Check break-time overlap
    if (existingDoctor.breakTime) {
      const breakStart = toMinutes(existingDoctor.breakTime.start);
      const breakEnd = toMinutes(existingDoctor.breakTime.end);

      if (
        breakStart === null ||
        breakEnd === null ||
        breakStart >= breakEnd
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid doctor's break time.",
        });
      }

      if (
        appointmentStart < breakEnd &&
        appointmentEnd > breakStart
      ) {
        return res.status(400).json({
          success: false,
          message: "Appointment overlaps with doctor's break time.",
        });
      }
    }

    // 12. Check whether appointment slot is already booked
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

    // 13. Create appointment
    const appointment = new Appointment({
      doctor: value.doctor,
      appointmentDate: value.appointmentDate,
      appointmentTime: value.appointmentTime,
      reason: value.reason,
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

  // Handle duplicate appointment slot
  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: "This appointment slot is already booked .",
    });
  }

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
    appointment.cancelledBy = "Patient";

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
