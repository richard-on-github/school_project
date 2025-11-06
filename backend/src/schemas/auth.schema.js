import Joi from "joi";

export const loginSchema = {
  body: Joi.object({
    email: Joi.string().email().required().messages({
      "string.email": "Email invalide",
      "any.required": "Email requis",
    }),
    mot_de_passe: Joi.string().required().messages({
      "any.required": "Mot de passe requis",
    }),
  }),
};
