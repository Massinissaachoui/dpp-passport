import joi from 'joi';

export const registerSchema = joi.object({
    email: joi.string().email().lowercase().trim().max(255).required(), //déclarer le type puis affiner
    firstName: joi.string().trim().max(50).required(),
    lastName: joi.string().trim().max(50).required(),
    password: joi.string().max(120).required()
});

export const loginSchema = joi.object({
    email: joi.string().email().trim().lowercase().max(255).required(),
    password: joi.string().required(),
    rememberMe: joi.boolean()
})


