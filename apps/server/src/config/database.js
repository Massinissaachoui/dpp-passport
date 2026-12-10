import mongoose from 'mongoose'
import logger from './logger.js'

const connectDB = async () => {
    try{
        const conn = await mongoose.connect(process.env.URI_DB, {dbName: process.env.DB_NAME || "dpp_battery"})

        logger.info(`Connecté a la base de donnée ${conn.connection.host}`)

        conn.connection.on("disconnected", () => 
                logger.warn("MongoDB déconnecté — tentative de reconnexion...")
        )

        conn.connection.on("error", (err) => 
                logger.error(`Erreur MongoDB : ${err.message}`)
        )   

    } catch (err) {
        logger.error(`Connexion MongoDB échouée : ${err.message}`)
        process.exit(1)
    }
    
}

export default connectDB
























