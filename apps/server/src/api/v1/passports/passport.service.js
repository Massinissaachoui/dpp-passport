import Passport from '../../../models/passport.model.js';
import AppError from '../../../utils/AppError.js';
import Product from "../../../models/product.model.js";
import deepMerge from '../../../utils/deepMerge.js';
import logger from '../../../config/logger.js';
import mongoose from 'mongoose';

const TRANSITIONS = {
    Draft: ["Active", "Archived"],
    Active: ["Archived"],
    Archived: [""]
}

const ALLOWED_ROLES_BY_TYPE = {
    MAINTENANCE: ["TECHNICIAN", "ADMIN"],
    REPARATION: ["TECHNICIAN", "ADMIN"],
    MESURE_SOH: ["TECHNICIAN", "RECYCLER", "ADMIN"],
    RECYCLAGE: ["RECYCLER", "ADMIN"],
    SECONDE_VIE: ["RECYCLER", "ADMIN"]
}


export async function getById(id,role){
    const passport = await Passport.findById(id).populate("productId", "name");

    if(!passport) throw new AppError("Passport introuvable",404);

    const passportData = passport.getDataForRole(role);

    if(passportData.status === "Draft" && !["ADMIN", "AUDITOR"].includes(role)) throw new AppError("Passport introuvable",404)

    return {passport: passportData}
}



export async function create(data, user){
    const productExist = await Product.exists({_id: data.productId});
    if (!productExist) throw new AppError("Le produit référencé n’existe pas",400);

    const passport = await Passport.create(data);

    return {passport: passport.getDataForRole(user.role)};
    
}



export async function update(id, data, user){
    const passport = await Passport.findById(id);
    if(!passport) throw new AppError("Passport introuvable",404);
    if(passport.status === "Archived") throw new AppError("Un passeport archivé ne peut plus être modifié",409)
    
    
    deepMerge(data, passport);

    if(passport.status === "Active") passport.version += 1;

    const passportUpdated = await passport.save();

    return {passport: passportUpdated.getDataForRole(user.role)}
}


export async function updateStatus(id, status, user){

    const passport = await Passport.findById(id);
    if(!passport) throw new AppError("Passport introuvable", 404)
    
    if(!TRANSITIONS[passport.status].includes(status)) throw new AppError(`Transition ${passport.status} vers ${status} non autorisée`, 409);

    passport.status = status;

    const passportUpdated = await passport.save();

    return {passport: passportUpdated.getDataForRole(user.role)}
}
    
export async function addEvent(id, data, user){

    if(!ALLOWED_ROLES_BY_TYPE[data.type].includes(user.role)){
        logger.warn(`Intervention refusée — ${data.type} tenté par ${user.id} (${user.role}) sur le passeport ${id}`)
        throw new AppError("Intervention non autorisée",403);
    }

    const passport = await Passport.findById(id);
    if(!passport) throw new AppError("Passeport introuvable", 404);

    if(passport.status !== "Active"){
        throw new AppError(
            `Impossible d'ajouter un événement : le passeport est ${passport.status}`,
            409
        );
    }

    passport.lifecycleEvents.push({
        ...data,
        performedBy: user.id,
        actorRole: user.role
    });

    passport.version += 1;
    const passportUpdated = await passport.save();

    logger.info(`Événement ${data.type} ajouté au passeport ${id} par ${user.id} (${user.role})`);

    return { passport: passportUpdated.getDataForRole(user.role) };
}


export async function list(query){
    const {status, page, limit, product, declarationUe} = query;
    const skip = (page-1)*limit;

    const filtre ={}
    if(status) filtre.status = status;
    if(product) filtre.product = product;
    if(declarationUe) filtre.declarationUe = declarationUe;

    console.log(`[DEBUG FILTRE UE_DEC] ${filtre.declarationUe}`)

   
    const [{passport, count}] = await Passport.aggregate([
            {
                $lookup:{
                    from: "products",
                    localField: "productId",
                    foreignField: "_id",
                    as: "product"
                }
            },

            {
                $match:{
                    ...(filtre.product && {"product.name": filtre.product}),
                    ...(filtre.status && {status: filtre.status}),
                    ...(filtre.declarationUe && {"compliance.euDeclarationDocument": {...(filtre.declarationUe === "true" ? {$nin : [null, ""]}: {$in : [null, ""]})}})
                }
            },

            {
                $facet:{
                    passport:[
                        {$sort:{updatedAt: -1}},

                        {$skip: skip},

                        {$limit: limit},

                        {$project: {_id:1, "identification.upi":1, productId:1, "product.name":1, status:1, version:1, "identification.operatorId":1, updatedAt:1} },

                    ],
                    count:[{
                        $count: "total"
                    }]
            }
            }

         ]);

    const total = count[0].total ?? 0;
    
    return {passport, page, limit, total}
}

export async function getPublicByUpi(upi){
    const passport = await Passport.findOne({"identification.upi": upi}).populate("productId", "name");
    if(!passport || passport.status !== "Active" ) throw new AppError("Passport introuvable",404);
    
    return {passport: passport.getDataForRole("CONSUMER")}
}

export async function getInterventions(userId){
    const passport = await Passport.aggregate([
        {$unwind: "$lifecycleEvents"},
        {$match:
            {"lifecycleEvents.performedBy": new mongoose.Types.ObjectId(userId)}
        },
        {
            $project:{
                lifecycleEvents: 1,
                _id :1,
                "identification.upi":1
            }
        },
        {
            $sort:{
                updatedAt: -1
            }
        }
    ])
    return{passport}
}