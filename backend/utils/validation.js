const Joi = require('joi');

const registerSchema = Joi.object({
  username: Joi.string().min(3).required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('user', 'admin').optional()
});

const loginSchema = Joi.object({
  username: Joi.string().required(),
  password: Joi.string().required()
});

const taskSchema = Joi.object({
  title: Joi.string().min(1).required(),
  status: Joi.string().valid('Pending', 'In Progress', 'Completed').optional()
});

module.exports = { registerSchema, loginSchema, taskSchema };
