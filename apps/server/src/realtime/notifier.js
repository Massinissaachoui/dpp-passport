import logger from "../config/logger.js";

let io = null;

export function initNotifier(instance){
    io = instance;
}
export function notifyAdmins(event, payload){
    emit("role:ADMIN",event, payload)
}

export function notifyUser(userId, event, payload){
    emit(`user:${userId}`, event, payload)
}

function emit(room, event, payload){
    if(!io) return

    try{
        io.to(room).emit(event, payload);
    }catch(err){
        logger.warn(`Notification perdue — ${event} vers ${room} : ${err.message}`)
    }
}