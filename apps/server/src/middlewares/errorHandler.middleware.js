import logger from "../config/logger.js";
import AppError from "../utils/AppError.js";

const normalize = (error)=>{
    if (error.name === "CastError") return new AppError("Données Invalides",400);
    if (error.name === "ValidationError") return new AppError("Données Invalides", 400);
    if (error.code === 11000)             return new AppError("Cette ressource existe déjà", 409);
    return error
}

export default function errorHandler(err, req, res, next){
    if(res.headersSent) return next(err);

    const error = normalize(err);
    //console.log('DEBUG →', error.name, '|', error.status, '|', error.statusCode, '|', error.constructor.name);

    let status = error.status||500;

    if (status >= 500) logger.error(error.stack)
    else logger.warn(`${status} ${req.method} ${req.originalUrl} - ${error.message}`)
    
  

    res.status(status).json({
        status: "error",
        message: status >= 500 && process.env.NODE_ENV === "production"  ? "Erreur interne du serveur" : error.message
    })
}