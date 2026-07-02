const Joi = require("joi");

const updateUserValidator = Joi.object({
  name: Joi.string().optional().trim(),
  phone: Joi.string()
    .trim()
    .pattern(/^[6-9]\d{9}$/)
    .optional(),
  profileImage: Joi.string().trim().optional(),
}).min(1);
