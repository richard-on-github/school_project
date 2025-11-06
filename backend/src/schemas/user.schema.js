import Joi from "joi";

export const createUserSchema = {
  body: Joi.object({
    nom: Joi.string().min(2).required(),
    prenoms: Joi.string().min(2).required(),
    email: Joi.string().email().required(),
    mot_de_passe: Joi.string().min(6).required(),
    role: Joi.string().valid("admin").required(),
  }),
};

export const updateProfileSchema = {
  body: Joi.object({
    nom: Joi.string().min(2).optional(),
    prenoms: Joi.string().min(2).optional(),
    email: Joi.string().email().optional(),
    mot_de_passe: Joi.string().min(6).optional().allow(""),
  }).min(1),
};
