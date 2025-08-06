const Joi = require('joi');

const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body);
    
    if (error) {
      const errorMessage = error.details[0].message;
      return res.status(400).json({
        success: false,
        error: errorMessage
      });
    }
    
    next();
  };
};

const adminRegistrationSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  full_name: Joi.string().required(),
  phone: Joi.string().required(),
  business_name: Joi.string().required(),
  business_type: Joi.string().required(),
  address: Joi.object().required(),
  bank_details: Joi.object({
    account_name: Joi.string().required(),
    account_number: Joi.string().required(),
    bank_name: Joi.string().required(),
    bank_code: Joi.string().required()
  }).required()
});

const adminLoginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required()
});

const productSchema = Joi.object({
  name: Joi.string().required(),
  description: Joi.string().required(),
  category_id: Joi.string().uuid().required(),
  admin_price: Joi.number().positive().required(),
  stock_quantity: Joi.number().integer().min(0).required(),
  attributes: Joi.object().default({})
});

module.exports = {
  validate,
  adminRegistrationSchema,
  adminLoginSchema,
  productSchema
};

