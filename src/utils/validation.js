import Joi from "joi"

export const validationSchemas = {
  superAdminRegister: Joi.object({
    name: Joi.string().required().min(2),
    email: Joi.string().email().required(),
    password: Joi.string().required().min(6),
  }),

  superAdminLogin: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required(),
  }),

  gymCreate: Joi.object({
    name: Joi.string().required().min(2),
    address: Joi.string().required(),
    contactInfo: Joi.string().required(),
  }),

  gymAdminCreate: Joi.object({
    name: Joi.string().required().min(2),
    email: Joi.string().email().required(),
    password: Joi.string().required().min(6),
    gymId: Joi.string().required(),
  }),

  memberCreate: Joi.object({
    name: Joi.string().required().min(2),
    email: Joi.string().email().required(),
    phone: Joi.string().required(),
    membershipPlanId: Joi.string().required(),
  }),

  trainerCreate: Joi.object({
    name: Joi.string().required().min(2),
    email: Joi.string().email().required(),
    phone: Joi.string().required(),
    specialization: Joi.string().required(),
  }),

  membershipPlanCreate: Joi.object({
    name: Joi.string().required(),
    durationMonths: Joi.number().required().positive(),
    price: Joi.number().required().positive(),
  }),

  paymentCreate: Joi.object({
    memberId: Joi.string().required(),
    amount: Joi.number().required().positive(),
    method: Joi.string().required(),
  }),
}

export function validate(schema, data) {
  const { error, value } = schema.validate(data, { abortEarly: false })
  if (error) {
    const errors = error.details.map((detail) => ({
      field: detail.path.join("."),
      message: detail.message,
    }))
    return { valid: false, errors }
  }
  return { valid: true, value }
}
