import AppError from '../utils/AppError.js';
import logger from '../config/logger.js'

export default function rbac(...allowedRoles){
    const allowed = allowedRoles.flat();

    return (req, res, next)=>{
        const user = req.user;
        if(!user){
            logger.error(`RBAC sans authMiddleware- ${req.method} ${req.originalUrl}`)
            return next(new AppError("Accès interdit",403));
        }

        if(!allowed.includes(user.role)){
            logger.warn(`Accès refusé ${user.id} ${user.role} - ${req.method} ${req.originalUrl}`)
            return next(new AppError("Accès interdit",403));
        }

        next();
    }
}



