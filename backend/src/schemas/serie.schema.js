import Joi from "joi";

const seriesValides = ["A4", "C", "D"];

export const serieSchema = {
  body: Joi.object({
    nom: Joi.string()
      .valid(...seriesValides)
      .required(),
  }),
};

export const paramsSchema = {
  params: Joi.object({
    id: Joi.number().integer().required(),
  }),
};
