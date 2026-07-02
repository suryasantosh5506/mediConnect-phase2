const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    specialization: {
      type: String,
      required: true,
      trim: true,
      enum: [
        "General Physician",
        "Cardiologist",
        "Dermatologist",
        "Dentist",
        "Neurologist",
        "Orthopedic",
        "Pediatrician",
        "Psychiatrist",
        "Gynecologist",
        "ENT Specialist",
        "Ophthalmologist",
        "Urologist",
      ],
    },

    qualification: {
      type: String,
      required: true,
      trim: true,
      enum: ["MBBS", "MD", "MS", "DM", "MCh", "BDS", "MDS", "DNB"],
    },

    yearsOfExperience: {
      type: Number,
      required: true,
      min: [0, "Experience cannot be negative"],
      default: 0,
    },

    hospitalName: {
      type: String,
      required: true,
      trim: true,
    },

    consultationFee: {
      type: Number,
      required: true,
      min: [0, "Fee cannot be negative"],
      default: 0,
    },

    bio: {
      type: String,
      trim: true,
      maxlength: 500,
    },

    availableDays: [
      {
        type: String,
        enum: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
      },
    ],

    timeSlot: {
      type: Number,
      default: 30, // in minutes
      enum: [15, 20, 30, 45, 60],
    },

    workingHours: {
      start: {
        type: String,
        default: "09:00",
      },
      end: {
        type: String,
        default: "17:00",
      },
    },

    breakTime: {
      start: {
        type: String,
        default: "12:00",
      },
      end: {
        type: String,
        default: "14:00",
      },
    },

    averageRating: {
      type: Number,
      default: 0,
      min: 0,
      max: 5,
    },

    totalReviews: {
      type: Number,
      default: 0,
      min: 0,
    },

    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Doctor", doctorSchema);
