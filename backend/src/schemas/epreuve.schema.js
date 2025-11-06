import Joi from "joi";

const classesValides = [
  "Sixième",
  "Cinquième",
  "Quatrième",
  "Troisième",
  "Seconde",
  "Première",
  "Terminale",
];
const seriesValides = ["A4", "C", "D"];
const anneesValidesRegex = /^\d{4}-\d{4}$/;

export const createEpreuveSchema = {
  body: Joi.object({
    matiereId: Joi.number().integer().required(),
    classe: Joi.string()
      .valid(...classesValides)
      .required(),
    serie: Joi.string()
      .valid(...seriesValides)
      .allow(null, "")
      .optional(),
    annee_scolaire: Joi.string().regex(anneesValidesRegex).required(),
    titre: Joi.string().allow(null, "").optional(),
    description: Joi.string().allow(null, "").optional(),
  }),
};

export const updateEpreuveSchema = {
  body: Joi.object({
    matiereId: Joi.number().integer().optional(),
    classe: Joi.string()
      .valid(...classesValides)
      .optional(),
    serie: Joi.string()
      .valid(...seriesValides)
      .allow(null, "")
      .optional(),
    annee_scolaire: Joi.string().regex(anneesValidesRegex).optional(),
    titre: Joi.string().allow(null, "").optional(),
    description: Joi.string().allow(null, "").optional(),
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
