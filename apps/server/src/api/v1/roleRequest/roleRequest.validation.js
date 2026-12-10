import joi from 'joi';

export const createRoleRequestSchema = joi.object({
    requestedRole : joi.string().valid("TECHNICIAN", "RECYCLER").required(),
    justification : joi.string().min(20).max(2000).trim().required(),
    documentUrl   : joi.string().uri().when("requestedRole",{
        is: "RECYCLER",
        then: joi.required(),
        otherwise: joi.optional()
    })
});


export const decisionSchema = joi.object({
    status        : joi.string().valid("APPROVED", "REJECTED").required(),
    decisionReason: joi.string().trim().when("status", {
        is       : "REJECTED",
        then     : joi.required(),
        otherwise: joi.optional()
    })
}).max(1000);

export const listQuerySchema = joi.object({
    status: joi.string().valid("PENDING", "APPROVED", "REJECTED").default("PENDING"),
    page: joi.number().integer().min(1).default(1),
    limit: joi.number().integer().min(1).max(30).default(20)
})