const Joi = require("joi");

const appointmentValidator = Joi.object({
  doctor: Joi.string().required(),

  appointmentDate: Joi.date().required(),

  appointmentTime: Joi.string().required(),

  status: Joi.string()
    .valid("Pending", "Approved", "Rejected", "Completed", "Cancelled")
    .optional(),

  reason: Joi.string().trim().min(5).max(500).required(),

  doctorNotes: Joi.string().trim().max(500).optional(),

  cancelledBy: Joi.string().valid("Patient", "Doctor").optional(),

  cancelReason: Joi.string().trim().max(500).optional(),

  paymentStatus: Joi.string().valid("Pending", "Paid", "Refunded").optional(),
});

module.exports = appointmentValidator;
