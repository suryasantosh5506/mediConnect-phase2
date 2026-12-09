
const Joi = require("joi");

const appointmentValidator = Joi.object({
  doctor: Joi.string().required(),

  appointmentDate: Joi.date().required(),

  appointmentTime: Joi.string().required(),

  reason: Joi.string().trim().min(5).max(500).required(),
});

module.exports = appointmentValidator;
