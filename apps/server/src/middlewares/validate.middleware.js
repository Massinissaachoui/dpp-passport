import AppError from '../utils/AppError.js';

 const SOURCE = {
        body: {
            read: (req) => req.body ?? {},
            write: (req, value) => {req.body = value}
        },

        query: {
            read: (req) => req.query,
            write: (req, value) => {req.validatedQuery = value}
        }
    }

export default function validate(schema, source="body"){

    const handler = SOURCE[source];
    
    if(!handler) throw new Error(`validate : source inconnue "${source}"`);

    return (req, res, next) => {
        const {error, value} = schema.validate(handler.read(req),{ abortEarly: false });
        if(error) throw new AppError(error.message, 400);
        handler.write(req, value);
        next();
    }
}