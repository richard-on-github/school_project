import Joi from "joi";

const classesValides = ["Sixième", "Cinquième", "Quatrième", "Troisième"];
const seriesValides = ["A4", "C", "D"];

const matiereBaseSchema = Joi.object({
  nom: Joi.string().min(2).required(),
  description: Joi.string().allow("").optional(),
  niveau: Joi.string().valid("college", "lycee").required(),
  classe: Joi.string().when("niveau", {
    is: "college",
    then: Joi.string()
      .valid(...classesValides)
      .required(),
    otherwise: Joi.forbidden(),
  }),
  serie: Joi.string().when("niveau", {
    is: "lycee",
    then: Joi.string()
      .valid(...seriesValides)
      .required(),
    otherwise: Joi.forbidden(),
  }),
});

export const createMatiereSchema = {
  body: matiereBaseSchema,
};

export const updateMatiereSchema = {
  body: matiereBaseSchema,
  params: Joi.object({
    id: Joi.number().integer().required(),
  }),
};

export const paramsSchema = {
  params: Joi.object({
    id: Joi.number().integer().required(),
  }),
};
