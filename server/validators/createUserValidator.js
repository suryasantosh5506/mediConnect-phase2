const Joi = require("joi");

const userValidator = Joi.object({
  name: Joi.string().required().trim(),
  email: Joi.string().required().trim().lowercase(),
  password: Joi.string().min(6).required(),
  phone: Joi.string()
    .trim()
    .pattern(/^[6-9]\d{9}$/)
    .optional(),
});

module.exports = userValidator;
