
export default function notFound(req,res,next){
    const err = new Error(`Route Introuvable: ${req.method} ${req.originalUrl}`);
    err.status = 404;

    next(err)
}