import joi from 'joi'

export const createProductSchema = joi.object({
    name: joi.string().trim().required(),
    brand: joi.string().trim().required(),
    category: joi.string().valid('EV Battery', 'Industrial Battery', 'Stationary Storage').required(),
    model: joi.string().trim().required(),
    year: joi.number().integer().min(2000).max(2100),
    reference: joi.string().trim(),
    description: joi.string().trim().max(2000)
});

export const updateProductSchema = createProductSchema.fork(["name", "brand", "category", "model", "year", "reference", "description"],
    (champs) => champs.optional()
);

