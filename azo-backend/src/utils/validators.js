const Joi = require('joi');

const productSchema = Joi.object({
  name: Joi.string().min(2).max(200).required(),
  slug: Joi.string().allow('', null),
  description: Joi.string().allow('', null),
  price: Joi.number().min(0).required(),
  discountPrice: Joi.number().min(0).allow(null),
  images: Joi.array().items(Joi.string()).default([]),
  stock: Joi.number().integer().min(0).default(0),
  categoryId: Joi.string().required(),
  subCategoryId: Joi.string().allow('', null),
  brand: Joi.string().allow('', null),
  tags: Joi.array().items(Joi.string()).default([]),
  sku: Joi.string().allow('', null),
  unit: Joi.string().allow('', null),
  isActive: Joi.boolean().default(true),
});

module.exports = { productSchema };
