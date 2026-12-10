import joi from 'joi';

// ─────────────────────────────────────────────────────────────
// Sous-schémas réutilisables
// ─────────────────────────────────────────────────────────────
export const messagesFr = {
    'any.required':        '{{#label}} est obligatoire',
    'any.only':            '{{#label}} doit être une des valeurs autorisées',
    'string.base':         '{{#label}} doit être du texte',
    'string.empty':        '{{#label}} ne peut pas être vide',
    'string.min':          '{{#label}} doit contenir au moins {{#limit}} caractères',
    'string.max':          '{{#label}} ne peut pas dépasser {{#limit}} caractères',
    'string.length':       '{{#label}} doit contenir exactement {{#limit}} caractères',
    'string.pattern.base': "{{#label}} n'a pas le format attendu",
    'string.uri':          '{{#label}} doit être une adresse web valide',
    'number.base':         '{{#label}} doit être un nombre',
    'number.min':          '{{#label}} doit être supérieur ou égal à {{#limit}}',
    'number.max':          '{{#label}} doit être inférieur ou égal à {{#limit}}',
    'array.base':          '{{#label}} doit être une liste',
    'array.min':           '{{#label}} doit contenir au moins {{#limit}} élément(s)',
    'object.base':         '{{#label}} doit être un objet',
};


const certificateSchema = joi.object({
    name:        joi.string().trim().max(200).required(),
    issuedBy:    joi.string().trim().max(200),
    expiryDate:  joi.date(),
    documentUrl: joi.string().uri().max(500),
});

const chemicalSchema = joi.object({
    name:          joi.string().trim().max(200).required(),
    casNumber:     joi.string().trim().max(20).required(),
    ceNumber:      joi.string().trim().max(20).required(),
    location:      joi.string().trim().max(200).required(),
    concentration: joi.string().trim().max(50).required(),
    isSvhc:        joi.boolean(),          // le modèle applique false par défaut
});

const measureSchema = (uniteMax = 20) => joi.object({
    value: joi.number().required(),
    unit:  joi.string().trim().max(uniteMax),   // le modèle applique une unité par défaut
});


// ─────────────────────────────────────────────────────────────
// Sections
// ─────────────────────────────────────────────────────────────

const identificationSchema = joi.object({
    upi:                 joi.string().trim().max(100).required(),
    gtin:                joi.string().trim().pattern(/^\d{8,14}$/).required()
                            .messages({ 'string.pattern.base': 'Le GTIN doit comporter 8 à 14 chiffres' }),
    operatorId:          joi.string().trim().max(100).required(),
    responsibleOperator: joi.string().trim().max(500).required(),
    digitalInstructions: joi.string().uri().max(500),
    otherOperators:      joi.array().items(joi.string().trim().max(300).optional()).optional(),
}).required();

const traceabilitySchema = joi.object({
    taric:          joi.string().trim().max(20).required(),
    installationId: joi.string().trim().max(100),
    importerId:     joi.string().trim().max(100),
    eoriNumber:     joi.string().trim().max(50),
}).required();

const complianceSchema = joi.object({
    responsibleOperator:   joi.string().trim().max(500).required(),
    euDeclarationDocument: joi.string().uri().max(500).required(),
    technicalDocs:         joi.array().items(joi.string().uri().max(500)).min(1).required(),
    certificates:          joi.array().items(certificateSchema).min(1).required(),
}).required();

const lifeCycleSchema = joi.object({
    durability:      joi.string().trim().max(1000),
    reliability:     joi.string().trim().max(1000),
    reusability:     joi.string().trim().max(1000),
    upgradability:   joi.object({
        possible: joi.boolean(),
        note:     joi.string().trim().max(1000),
    }),
    repairability:   joi.boolean(),
    maintenance:     joi.string().trim().max(1000),
    refurbishment:   joi.string().trim().max(1000),
    remanufacturing: joi.string().trim().max(1000),
    recyclability:   joi.object({
        percentage: joi.number().min(0).max(100),
        materials:  joi.array().items(joi.string().trim().max(100)),
    }),
    materialRecovery: joi.array().items(joi.string().trim().max(100)),
});

const environmentSchema = joi.object({
    carbonFootprint: joi.object({
        value: joi.number().min(0).required(),
        unit:  joi.string().trim().max(20),
    }).required(),
    environmentalFootprint: joi.string().trim().max(2000),
    materialFootprint: joi.object({
        recycledContent: joi.number().min(0).max(100),
    }),
    energyConsumption:     measureSchema(),
    waterConsumption:      measureSchema(),
    criticalMaterials:     joi.array().items(joi.string().trim().max(100)).min(1).required(),
    wasteProduction:       joi.string().trim().max(2000),
    airWaterSoilEmissions: joi.string().trim().max(2000),
    microplastics:         joi.string().trim().max(1000),
    lightweightDesign:     joi.string().trim().max(1000),
}).required();

const substanceSchema = joi.object({
    chemicals:   joi.array().items(chemicalSchema),
    safeUseInfo: joi.string().trim().max(3000).required(),
}).required();

const documentationSchema = joi.object({
    spareParts:         joi.array().items(joi.string().trim().max(300)),
    consumables:        joi.array().items(joi.string().trim().max(300)),
    partsCompatibility: joi.string().trim().max(1000),
    maintenance:        joi.string().trim().max(2000),
    repair:             joi.string().trim().max(2000),
    disassembly:        joi.string().trim().max(2000),
    reuse:              joi.string().trim().max(2000),
    recycling:          joi.string().trim().max(2000).required(),
}).required();

const performanceSchema = joi.object({
    functionalDescription: joi.string().trim().max(2000),

    nominalCapacity: measureSchema(),
    nominalVoltage:  measureSchema(),
    power:           measureSchema(),

    expectedLifetimeCycles: joi.number().integer().min(0),

    endOfLifeThreshold: joi.object({
        value: joi.number().min(0).max(100).required(),
        unit:  joi.string().trim().max(20),
    }),

    temperatureRange: joi.object({
        min:  joi.number().required(),
        max:  joi.number().greater(joi.ref('min')).required(),
        unit: joi.string().trim().max(20),
    }),

    roundTripEfficiency: joi.object({
        value: joi.number().min(0).max(100).required(),
        unit:  joi.string().trim().max(20),
    }),

    internalResistance: measureSchema(),

    cRate: joi.string().trim().max(50),

    weight: measureSchema(),
    volume: measureSchema(),
});


// ─────────────────────────────────────────────────────────────
// Création
//
// `status` et `version` ne sont PAS déclarés : Joi rejette les clés
// inconnues, donc un client qui tenterait de créer directement un
// passeport « Active » reçoit un 400. Même chose pour _id, createdAt
// et updatedAt.
// ─────────────────────────────────────────────────────────────

export const createPassportSchema = joi.object({
    status: joi.string().valid("Active", "Draft").required(),
    productId: joi.string().hex().length(24).required()
                  .messages({ 'string.hex': 'La référence produit doit être un identifiant valide' }),

    identification: identificationSchema,
    traceability:   traceabilitySchema,
    compliance:     complianceSchema,
    environment:    environmentSchema,
    substance:      substanceSchema,
    documentation:  documentationSchema,

    lifeCycle:   lifeCycleSchema,     // optionnelles : aucun champ requis à l'intérieur
    performance: performanceSchema,
})


// ─────────────────────────────────────────────────────────────
// Mise à jour partielle (PATCH)
//
// Tout devient optionnel, mais `.min(1)` refuse un corps vide.
// `productId` et `upi` sont absents : on ne rattache pas un passeport
// à un autre produit, et l'identifiant unique ne se renomme pas.
// ─────────────────────────────────────────────────────────────

export const updatePassportSchema = joi.object({
    identification: identificationSchema.fork(
        ['upi', 'gtin', 'operatorId', 'responsibleOperator'],
        (champ) => champ.optional()
    ).fork(['upi'], (champ) => champ.forbidden()).optional(),

    traceability: traceabilitySchema.fork(['taric'], (c) => c.optional()).optional(),

    compliance: complianceSchema.fork(
        ['responsibleOperator', 'euDeclarationDocument', 'technicalDocs', 'certificates'],
        (c) => c.optional()
    ).optional(),

    environment: environmentSchema.fork(
        ['carbonFootprint', 'criticalMaterials'],
        (c) => c.optional()
    ).optional(),

    substance: substanceSchema.fork(['safeUseInfo'], (c) => c.optional()).optional(),

    documentation: documentationSchema.fork(['recycling'], (c) => c.optional()).optional(),

    lifeCycle:   lifeCycleSchema,
    performance: performanceSchema,
}).min(1);


// ─────────────────────────────────────────────────────────────
// Changement de statut
// ─────────────────────────────────────────────────────────────

export const changeStatusSchema = joi.object({
    status: joi.string().valid('Draft', 'Active', 'Archived').required(),
});


// ─────────────────────────────────────────────────────────────
// Ajout d'un evenement
//

export const addEventSchema = joi.object({
    type: joi.string().valid("MAINTENANCE", "REPARATION", "MESURE_SOH", "RECYCLAGE", "SECONDE_VIE").required(),
    date: joi.date().max('now').required(),
    description: joi.string().max(5000).trim().required(),
    stateOfHealth: joi.number().min(0).max(100),
    documentUrl: joi.string().uri()
})

// ─────────────────────────────────────────────────────────────
// lister les passports
//

export const listQuerySchema = joi.object({
    status: joi.string().valid('Draft', 'Active', 'Archived'),
    page: joi.number().integer().min(1).default(1),
    limit: joi.number().integer().min(1).max(30).default(10),
    product: joi.string(),
    declarationUe: joi.string()
})