import 'dotenv/config';
import http from 'node:http'
import {Server} from 'socket.io'
import connectDB from "./config/database.js";
import app from "./app.js";
import logger from "./config/logger.js";
import jwt from 'jsonwebtoken';
import { initNotifier } from './realtime/notifier.js';



const PORT = process.env.PORT || 5000 //NULL NaN FALSE UNDEFINED "" 0


await connectDB()

const serverHttp = http.createServer(app);
const io = new Server(serverHttp, {cors:{
    origin: process.env.CLIENT_URL,
    credentials: true
}})

io.use((socket, next)=>{
    const token = socket.handshake.auth?.token;

    if(!token){
        logger.warn(`Socket refusé — jeton absent — ${socket.handshake.address}`);
        return next( new Error("Jeton absent"));
    } 

    let payload;

    try{
        payload = jwt.verify(token, process.env.JWT_SECRET);
    }catch(err){
        logger.warn(`Socket refusé — ${err.name} — ${socket.handshake.address}`);
        return next(new Error("Jeton Invalide"));  
    }

    socket.data.user = {id: payload.sub, role: payload.role};

    socket.join(`user:${payload.sub}`);
    socket.join(`role:${payload.role}`);

    next();
})

initNotifier(io);

serverHttp.listen(PORT, ()=>{
    logger.info(`Server listening on port ${PORT}`)
})