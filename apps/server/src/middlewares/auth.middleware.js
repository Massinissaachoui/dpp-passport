import jwt from 'jsonwebtoken';
import AppError from '../utils/AppError.js';


export default function authMiddleware(req, res, next){
    const header = req.headers.authorization;

    if(!header || !header.startsWith('Bearer ')){
        return next(new AppError("Jeton manquant",401));
    }

    let payload;
    try{
        payload = jwt.verify(header.split(" ")[1], process.env.JWT_SECRET);
    }catch(err){
        if(err.name === "TokenExpiredError") return next(new AppError("Jeton expiré",401));
        if(err.name === "JsonWebTokenError") return next(new AppError("Jeton Invalide", 401));
        return next(err);
    }

    req.user = { id: payload.sub, role: payload.role };
    return next();
}