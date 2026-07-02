const path = require("path");

require("dotenv").config({
  path: path.join(__dirname, "../.env"),
});
const mongoose = require("mongoose");

const User = require("../models/userModel");
const Doctor = require("../models/doctorModel");
const Appointment = require("../models/appointmentModel");

const seedAppointments = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    await Appointment.deleteMany({});

    const patient = await User.findOne({ email: "santosh@gmail.com" });

    const doctors = await Doctor.find();

    if (!patient) {
      console.log("Patient not found.");
      process.exit();
    }

    if (doctors.length === 0) {
      console.log("Doctors not found.");
      process.exit();
    }

    await Appointment.insertMany([
      {
        patient: patient._id,
        doctor: doctors[0]._id,
        appointmentDate: new Date("2026-07-10"),
        appointmentTime: "09:00",
        reason: "Regular heart check-up",
        status: "Approved",
        paymentStatus: "Paid",
      },
      {
        patient: patient._id,
        doctor: doctors[1]._id,
        appointmentDate: new Date("2026-07-12"),
        appointmentTime: "11:30",
        reason: "Skin allergy consultation",
        status: "Pending",
        paymentStatus: "Pending",
      },
      {
        patient: patient._id,
        doctor: doctors[2]._id,
        appointmentDate: new Date("2026-07-15"),
        appointmentTime: "14:30",
        reason: "Migraine treatment",
        status: "Completed",
        doctorNotes:
          "Patient responding well to medication. Follow-up after 2 weeks.",
        paymentStatus: "Paid",
      },
      {
        patient: patient._id,
        doctor: doctors[3]._id,
        appointmentDate: new Date("2026-07-18"),
        appointmentTime: "10:30",
        reason: "Knee pain",
        status: "Rejected",
        paymentStatus: "Refunded",
      },
      {
        patient: patient._id,
        doctor: doctors[0]._id,
        appointmentDate: new Date("2026-07-20"),
        appointmentTime: "15:00",
        reason: "Chest pain follow-up",
        status: "Cancelled",
        canceldBy: "User",
        cancelReason: "Personal emergency",
        paymentStatus: "Refunded",
      },
    ]);

    console.log("Appointments seeded successfully.");

    process.exit();
  } catch (err) {
    console.log(err);
    process.exit(1);
  }
};

seedAppointments();
