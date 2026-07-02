const path = require("path");

require("dotenv").config({
  path: path.join(__dirname, "../.env"),
});

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const User = require("./../models/userModel");
const Doctor = require("./../models/doctorModel");

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected");

    // Clear existing data
    await Doctor.deleteMany({});
    await User.deleteMany({});

    const password = await bcrypt.hash("123456", 10);

    // Create Users
    const users = await User.insertMany([
      {
        name: "Rahul Sharma",
        email: "rahul@gmail.com",
        password,
        role: "doctor",
        phone: "9876543210",
      },
      {
        name: "Priya Patel",
        email: "priya@gmail.com",
        password,
        role: "doctor",
        phone: "9876543211",
      },
      {
        name: "Amit Verma",
        email: "amit@gmail.com",
        password,
        role: "doctor",
        phone: "9876543212",
      },
      {
        name: "Sneha Reddy",
        email: "sneha@gmail.com",
        password,
        role: "doctor",
        phone: "9876543213",
      },
      {
        name: "Santosh Reddy",
        email: "santosh@gmail.com",
        password,
        role: "patient",
        phone: "9876543214",
      },
      {
        name: "Admin",
        email: "admin@gmail.com",
        password,
        role: "admin",
        phone: "9999999999",
      },
    ]);

    // Create Doctors
    await Doctor.insertMany([
      {
        user: users[0]._id,
        specialization: "Cardiologist",
        qualification: "MD",
        yearsOfExperience: 12,
        hospitalName: "Apollo Hospital",
        consultationFee: 800,
        bio: "Heart specialist with 12 years of experience.",
        availableDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        timeSlot: 30,
        workingHours: {
          start: "09:00",
          end: "17:00",
        },
        breakTime: {
          start: "13:00",
          end: "14:00",
        },
        averageRating: 4.8,
        totalReviews: 150,
        status: "Approved",
      },
      {
        user: users[1]._id,
        specialization: "Dermatologist",
        qualification: "MD",
        yearsOfExperience: 8,
        hospitalName: "Yashoda Hospital",
        consultationFee: 600,
        bio: "Skin specialist.",
        availableDays: ["Monday", "Wednesday", "Friday", "Saturday"],
        timeSlot: 20,
        workingHours: {
          start: "10:00",
          end: "18:00",
        },
        breakTime: {
          start: "13:30",
          end: "14:00",
        },
        averageRating: 4.6,
        totalReviews: 95,
        status: "Approved",
      },
      {
        user: users[2]._id,
        specialization: "Neurologist",
        qualification: "DM",
        yearsOfExperience: 15,
        hospitalName: "Care Hospital",
        consultationFee: 1000,
        bio: "Brain and nervous system specialist.",
        availableDays: ["Tuesday", "Thursday", "Saturday"],
        timeSlot: 30,
        workingHours: {
          start: "09:00",
          end: "16:00",
        },
        breakTime: {
          start: "12:30",
          end: "13:30",
        },
        averageRating: 4.9,
        totalReviews: 210,
        status: "Approved",
      },
      {
        user: users[3]._id,
        specialization: "Orthopedic",
        qualification: "MS",
        yearsOfExperience: 10,
        hospitalName: "KIMS Hospital",
        consultationFee: 700,
        bio: "Bone and joint specialist.",
        availableDays: ["Monday", "Tuesday", "Thursday", "Friday"],
        timeSlot: 15,
        workingHours: {
          start: "08:00",
          end: "15:00",
        },
        breakTime: {
          start: "11:30",
          end: "12:00",
        },
        averageRating: 4.7,
        totalReviews: 130,
        status: "Approved",
      },
    ]);

    console.log("Database seeded successfully.");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedDB();
