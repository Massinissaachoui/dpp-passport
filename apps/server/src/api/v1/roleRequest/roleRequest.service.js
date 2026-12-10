import RoleRequest from "../../../models/roleRequest.model.js";
import User from '../../../models/user.model.js';
import AppError from '../../../utils/AppError.js';
import logger from '../../../config/logger.js';
import { notifyAdmins, notifyUser } from "../../../realtime/notifier.js";

export async function create(data, user){
    
    const request = await RoleRequest.findOne({
        userId: user.id, 
        status: "PENDING",
    })

    if(request) throw new AppError(`Une demande pour ${request.requestedRole} est déja en attente`,409);

    
    const roleRequest = await RoleRequest.create({
        userId: user.id,
        ...data
    })

    logger.info(`Demande de rôle ${data.requestedRole} déposée par ${user.id} — demande ${roleRequest._id}`);

    notifyAdmins("roleRequest:new", {
        id: roleRequest._id, 
        RequestRole: roleRequest.requestedRole, 
        date: roleRequest.createdAt
    })
    
    return {roleRequest};
}

export async function findMine(id){
    const roleRequests = await RoleRequest.find({userId:id})
        .sort({createdAt:-1})
        .select("-reviewedBy")
    
    return {roleRequests}
}

export async function list(query){
    const{status, page, limit} = query;
    const skip = (page-1)*limit;

    const filtre ={}

    if (query.status) filtre.status = status;


    const [roleRequest, total] = await Promise.all([
        RoleRequest.find(filtre).populate("userId", "email firstName lastName").sort({createdAt: -1}).skip(skip).limit(limit),
        RoleRequest.countDocuments(filtre)
    ])

    return {roleRequest, total, page, limit};
}

export async function decide(id,data, admin){
    const {status, decisionReason} = data;

    const roleRequest = await RoleRequest.findById(id);
    if(!roleRequest) throw new AppError("Aucune demande correspondante",404);

    if(roleRequest.status !== "PENDING") throw new AppError("La demande est déja traitée",409);

    if(status === "APPROVED"){
        const user = await User.findByIdAndUpdate(roleRequest.userId, {role: roleRequest.requestedRole});
        if(!user) throw new AppError("Le compte associé à cette demande n'existe plus", 404);
    }

    const update = {
        status: status,
        reviewedBy: admin.id,
        reviewedAt: new Date()
    }
    

    if(decisionReason) roleRequest.decisionReason = decisionReason;

    Object.assign(roleRequest, update);

    try {
        await roleRequest.save();
    } catch (err) {
        logger.error(
            `Incohérence : rôle ${roleRequest.requestedRole} accordé à ${roleRequest.userId}, ` +
            `demande ${id} non mise à jour — ${err.message}`
        );
        throw err;
    }

    logger.info(
        `Demande ${id} ${status} par ${admin.id} — ${roleRequest.requestedRole} pour ${roleRequest.userId}`
    );

    notifyUser(roleRequest.userId,"roleRequest:decided",{
        id: roleRequest._id, 
        requestedRole: roleRequest.requestedRole,
        status:roleRequest.status,
        date: roleRequest.reviewedAt,
        decisionReason: roleRequest.decisionReason
    })

    return {roleRequest}

}
