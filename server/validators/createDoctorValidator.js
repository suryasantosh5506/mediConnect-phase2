const Joi = require("joi");

const createDoctorValidator = Joi.object({
  specialization: Joi.string()
    .valid(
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
    )
    .trim()
    .required(),

  qualification: Joi.string()
    .valid("MBBS", "MD", "MS", "DM", "MCh", "BDS", "MDS", "DNB")
    .trim()
    .required(),

  yearsOfExperience: Joi.number().min(0).max(60).required(),

  hospitalName: Joi.string().trim().min(3).max(100).required(),

  consultationFee: Joi.number().min(0).max(10000).required(),

  bio: Joi.string().trim().max(500).optional(),

  availableDays: Joi.array()
    .items(
      Joi.string().valid(
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ),
    )
    .min(1)
    .required(),

  timeSlot: Joi.number().valid(15, 20, 30, 45, 60).default(30),

  workingHours: Joi.object({
    start: Joi.string()
      .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/)
      .required(),

    end: Joi.string()
      .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/)
      .required(),
  }).required(),

  breakTime: Joi.object({
    start: Joi.string()
      .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/)
      .required(),

    end: Joi.string()
      .pattern(/^([01]\d|2[0-3]):([0-5]\d)$/)
      .required(),
  }).optional(),
});

module.exports = createDoctorValidator;
