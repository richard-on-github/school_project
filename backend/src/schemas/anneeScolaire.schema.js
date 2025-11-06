import Joi from "joi";

export const createAnneeSchema = {
  body: Joi.object({
    annee: Joi.string()
      .regex(/^\d{4}-\d{4}$/)
      .required()
      .messages({
        "string.pattern.base": "Le format doit être AAAA-AAAA",
        "any.required": "Année requise",
      }),
  }),
};
