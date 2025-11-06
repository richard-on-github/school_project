import Joi from "joi";

export const createEvenementSchema = {
  body: Joi.object({
    titre: Joi.string().min(3).required(),
    description: Joi.string().allow(null, "").optional(),
    date: Joi.date().iso().allow(null, "").optional(),
  }),
};

export const updateEvenementSchema = {
  body: Joi.object({
    titre: Joi.string().min(3).optional(),
    description: Joi.string().allow(null, "").optional(),
    date: Joi.date().iso().allow(null, "").optional(),
  }).min(1),
  params: Joi.object({
    id: Joi.number().integer().required(),
  }),
};

export const paramsSchema = {
  params: Joi.object({
    id: Joi.number().integer().required(),
  }),
};
