// Middleware pour valider les données Joi
export const validateRequest = (schema) => {
  return (req, res, next) => {
    const options = {
      abortEarly: false,
      allowUnknown: true,
      stripUnknown: true,
    };

    if (schema.body) {
      const { error, value } = schema.body.validate(req.body, options);
      if (error) {
        const errors = error.details.map((detail) => detail.message).join(", ");
        res.status(400);
        throw new Error(`Erreur de validation (body): ${errors}`);
      }
      req.body = value;
    }

    if (schema.params) {
      const { error, value } = schema.params.validate(req.params, options);
      if (error) {
        const errors = error.details.map((detail) => detail.message).join(", ");
        res.status(400);
        throw new Error(`Erreur de validation (params): ${errors}`);
      }
      req.params = value;
    }

    if (schema.query) {
      const { error, value } = schema.query.validate(req.query, options);
      if (error) {
        const errors = error.details.map((detail) => detail.message).join(", ");
        res.status(400);
        throw new Error(`Erreur de validation (query): ${errors}`);
      }
      req.query = value;
    }

    next();
  };
};
