import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import notFound from './middlewares/notFound.middleware.js'
import errorHandler from './middlewares/errorHandler.middleware.js'
import mongoose from 'mongoose'
import authRouter from './api/v1/auth/auth.routes.js'
import passportRouter from './api/v1/passports/passport.routes.js'
import roleRequestRouter from './api/v1/roleRequest/roleRequest.route.js'
import productRouter from './api/v1/products/product.routes.js'

const app = express()

if (process.env.NODE_ENV === 'production') app.set('trust proxy', 1)

app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials: true
}));

app.use(cookieParser());
app.use(express.json());

app.get("/api/health", (req, res)=>{

    const state = mongoose.connection.readyState

    res.status(state === 1 ? 200 : 503).json({ //503 db pas connectée
        status:state === 1 ? "ok": "degraded" ,
        db: mongoose.STATES[state]
    })
});

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/passport",passportRouter);
app.use("/api/v1/role-requests", roleRequestRouter);
app.use("/api/v1/products", productRouter);

app.use(notFound);

app.use(errorHandler);



export default app