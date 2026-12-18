import mongoose from 'mongoose'
import AppError from '../utils/AppError.js'


const { Schema } = mongoose


function requiredWhenPublished() {
    return this.status !== 'Draft'
}


/**
 * @param {string} message message d'erreur renvoyé à l'API
 */

function nonEmptyWhenPublished(message) {
    return {
        validator(value) {
            return this.status === 'Draft' || (Array.isArray(value) && value.length > 0)
        },
        message,
    }
}


//-------------- Schemas reutilisables / sous documents-----------

const CertificateSchema = new Schema({
    name: {
        type: String,
        required: [true, 'Le nom du certificat est obligatoire'],
        trim: true
    },
    issuedBy:    { type: String, trim: true },
    expiryDate:  Date,
    documentUrl: { type: String, trim: true }
},
{ _id: false })

const chemicalsSchema = new Schema({
    name: {
        type: String,
        required: [true, 'Le nom de la substance est obligatoire'],
        trim: true
    },

    casNumber: {
        type: String,
        required: [true, 'Le numéro CAS est obligatoire'],
        trim: true
    },

    ceNumber: {
        type: String,
        required: [true, 'Le numéro CE est obligatoire'],
        trim: true
    },

    location: {
        type: String,
        required: [true, 'La localisation de la substance est obligatoire'],
        trim: true
    },

    concentration: {
        type: String,
        required: [true, 'La concentration est obligatoire'],
        trim: true
    },

    isSvhc: {
        type: Boolean,
        required: [true, 'Le caractère SVHC doit être déclaré explicitement']
    },
}, { _id: false })

const lifecycleEvent = new Schema({
    type: {
        type: String,
        enum: ['MAINTENANCE', 'REPARATION', 'MESURE_SOH', 'RECYCLAGE', 'SECONDE_VIE'],
        required: [true, 'Le type est obligatoire']
    },

    date: {
        type: Date,
        required: [true, "La date de l'intervention est obligatoire"]
    },

    performedBy: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'La référence utilisateur est obligatoire']
    },

    actorRole: {
        type: String,
        required: [true, "Le rôle de l'intervenant est obligatoire"],
        trim: true
    },

    description: {
        type: String,
        required: [true, 'La description est obligatoire'],
        trim: true
    },

    stateOfHealth: {
        type: Number,
        min: 0,
        max: 100,
    },

    documentUrl: { type: String, trim: true }
}, {
    timestamps: true
})


//-------------------Schema du passeport--------------------------
const PassportSchema = new Schema({


    //------------------Champs de base-------------------
    // Obligatoire même en brouillon : un passeport sans produit n'a pas de sens.
    productId: {
        type: Schema.Types.ObjectId,
        ref: 'Product',
        required: [true, 'La référence produit est obligatoire'],
        index: true
    },

    version: {
        type: Number,
        min: 1,
        default: 1
    },

    status: {
        type: String,
        enum: ['Draft', 'Active', 'Archived'],
        default: 'Draft',
        index: true
    },

    //------------Section 01: Identification

    identification: {
        upi: {
            type: String,
            required: [requiredWhenPublished, "L'identifiant unique produit (UPI) est obligatoire"],
            trim: true,
        },

        gtin: {
            type: String,
            required: [requiredWhenPublished, 'Le GTIN est obligatoire'],
            trim: true
        },

        operatorId: {
            type: String,
            required: [requiredWhenPublished, "L'identifiant de l'opérateur économique est obligatoire"],
            trim: true
        },

        responsibleOperator: {
            type: String,
            required: [requiredWhenPublished, "Les informations sur le fabricant sont obligatoires"],
            trim: true
        },

        digitalInstructions: { type: String, trim: true }, //url du manuel
        otherOperators: [String], //operateurs qui interviennent lors du cycle de vie

    },

    //------------Section 07: traceability
    traceability: {
        taric: {      // selon la nomenclature UE
            type: String,
            required: [requiredWhenPublished, 'Le code tarifaire douanier est obligatoire'],
            trim: true
        },
        installationId: String, //id site d'installation
        importerId: String,
        eoriNumber: String, //identifie une entreprise lors de ses opérations douanières dans l'UE
    },


    //------------Section 02: conformité
    compliance: {
        responsibleOperator: { //Opérateur responsable conformité
            type: String,
            required: [requiredWhenPublished, "L'opérateur responsable est obligatoire"],
            trim: true
        },

        euDeclarationDocument: { //La déclaration de conformité UE
            type: String,
            required: [requiredWhenPublished, 'La déclaration UE de conformité est obligatoire'],
            trim: true
        },

        technicalDocs: {
            type: [String],
            validate: nonEmptyWhenPublished('Au moins un document technique est obligatoire')
        },

        certificates: {
            type: [CertificateSchema],
            validate: nonEmptyWhenPublished('Au moins un certificat de conformité est obligatoire')
        },
    },


    //------------Section 03: cycle de vie
    lifeCycle: {
        durability: String,

        reliability: String,

        reusability: String,

        upgradability: {
            possible: { type: Boolean, default: false },
            note: String
        },

        repairability: { type: Boolean, default: false },

        maintenance: String,

        refurbishment: String, //Possibilités de remise à neuf

        remanufacturing: String, //Possibilités de remanufacturing

        recyclability: {
            percentage: { type: Number, min: 0, max: 100 },
            materials:  [String],
        },

        materialRecovery: [String], //Matériaux récupérables en fin de vie

    },

    //------------Section 04: environment
    environment: {
        // Seule mesure obligatoire du passeport : l'empreinte carbone est
        // imposée par le règlement, contrairement aux caractéristiques
        // techniques de la section Performance.
        carbonFootprint: {
            value: {
                type: Number,
                required: [requiredWhenPublished, "L'empreinte carbone est obligatoire"]
            },
            unit: { type: String, default: 'tCO2e' }
        },

        environmentalFootprint: String, //Description impact environnemental global

        materialFootprint: {
            recycledContent: { type: Number, min: 0, max: 100 }, // % contenu recyclé
        },

        energyConsumption: {
            value: Number,
            unit: { type: String, default: 'kWh' }
        },

        waterConsumption: {
            value: Number,
            unit: { type: String, default: 'L' }
        },

        criticalMaterials: {
            type: [String],
            validate: nonEmptyWhenPublished('Au moins une matière première critique est obligatoire')
        }, //Utilisation des ressources

        wasteProduction: String, // Description des dechets produits

        airWaterSoilEmissions: String,

        microplastics: String,

        lightweightDesign: String // conception visant à réduire le poids

    },


    //------------Section 05: substance
    substance: {
        chemicals: {
            type: [chemicalsSchema],
            validate: nonEmptyWhenPublished('La liste des substances présentes est obligatoire')
        },
        safeUseInfo: {
            type: String,
            required: [requiredWhenPublished, "Les consignes d'utilisation sécurisée sont obligatoires"],
            trim: true
        }
    },


    //------------Section 06: documentation
    documentation: {
        spareParts: [String], //Liste des pièces détachées disponibles
        consumables: [String],
        partsCompatibility: String,
        maintenance:        String, //guide de maintenance
        repair:             String, //Instructions de réparation
        disassembly:        String, //Instructions de démontage
        reuse:              String, //Instructions de réutilisation
        recycling: {
            type: String,
            required: [requiredWhenPublished, 'Les instructions de recyclage sont obligatoires'],
            trim: true
        }

    },

    //------------Section 07: performance
    performance: {
        functionalDescription: String,  //description fonctionnelle générale

        nominalCapacity: {              //capacité nominale
            value: Number,
            unit: { type: String, default: 'kWh' }
        },

        nominalVoltage: {               //tension nominale
            value: Number,
            unit: { type: String, default: 'V' }
        },

        power: {                        //puissance
            value: Number,
            unit: { type: String, default: 'W' }
        },

        expectedLifetimeCycles: Number, //durée de vie attendue, en cycles

        endOfLifeThreshold: {           //capacité seuil de fin de vie
            value: Number,
            unit: { type: String, default: '%' }
        },

        temperatureRange: {             //plage de températures admissible
            min: Number,
            max: Number,
            unit: { type: String, default: '°C' }
        },

        roundTripEfficiency: {          //rendement aller-retour
            value: Number,
            unit: { type: String, default: '%' }
        },

        internalResistance: {           //résistance interne
            value: Number,
            unit: { type: String, default: 'mΩ' }
        },

        cRate: String,                  //taux C des cycles de référence

        weight: {
            value: Number,
            unit: { type: String, default: 'kg' }
        },

        volume: {
            value: Number,
            unit: { type: String, default: 'm³' }
        }
    },

    //------------Section 08: lifecycleEvents
    lifecycleEvents: [lifecycleEvent]



},
{
    timestamps: true,
    collection: 'passports'
})


// ---------------------------------------------------------------------------
// Index
// --------------------------------------------------------------------------
PassportSchema.index(
    { 'identification.upi': 1 },
    {
        unique: true,
        partialFilterExpression: { 'identification.upi': { $type: 'string' } }
    }
)

// Sert la liste « Mes interventions » : filtre par acteur, tri par date.
PassportSchema.index({ 'lifecycleEvents.performedBy': 1, 'lifecycleEvents.date': -1 })


PassportSchema.methods.getDataForRole = function (role) {
    const { __v, _id, ...passport } = this.toObject();

    const base = { id: _id, version: passport.version, status: passport.status, productId: passport.productId};


    const publicCompliance = {
        responsibleOperator:   passport.compliance?.responsibleOperator,
        euDeclarationDocument: passport.compliance?.euDeclarationDocument
    };


    const publicDocumentation = {
        consumables: passport.documentation?.consumables,
        maintenance: passport.documentation?.maintenance,
        repair:      passport.documentation?.repair,
        reuse:       passport.documentation?.reuse,
        recycling:   passport.documentation?.recycling
    };

    
    const publicSubstance = {
        chemicals: passport.substance?.chemicals?.map(
            ({ name, casNumber, ceNumber, isSvhc }) => ({ name, casNumber, ceNumber, isSvhc })
        ),
        safeUseInfo: passport.substance?.safeUseInfo
    };

    const publicView = {
        ...base,
        identification:  passport.identification,
        performance:     passport.performance,
        lifeCycle:       passport.lifeCycle,
        environment:     passport.environment,
        substance:       publicSubstance,
        compliance:      publicCompliance,
        documentation:   publicDocumentation,
        lifecycleEvents: passport.lifecycleEvents
    };

    switch (role) {
        // Point 1 uniquement
        case "CONSUMER":
            return publicView;

        case "TECHNICIAN":
            return {
                ...publicView,
                substance:       passport.substance,
                documentation:   passport.documentation,
                lifecycleEvents: passport.lifecycleEvents
            };

       
            return {
                ...publicView,
                substance: passport.substance,
                documentation: {
                    ...publicDocumentation,
                    disassembly: passport.documentation?.disassembly
                },
                lifecycleEvents: passport.lifecycleEvents
            };

        case "AUDITOR":
            return {
                ...publicView,
                substance:     passport.substance,
                documentation: passport.documentation,
                compliance:    passport.compliance,
                traceability:  passport.traceability
            };

        // Opérateur économique responsable : accès intégral
        case "ADMIN":
            return { id: _id, ...passport };

        default:
            throw new AppError(`Rôle non couvert par la matrice : ${role}`, 403);
    }
};

export default mongoose.model("Passport", PassportSchema)