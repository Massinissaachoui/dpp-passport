import {createLogger, format, transports} from 'winston'

const logger = createLogger({
    level: process.env.LOG_LEVEL || "info",
    format: format.combine(
        format.timestamp({format: "YYYY-MM-DD HH:mm:ss"}),
        format.errors({stack: true}),
        format.json()
    ),
    transports: [new transports.Console({
        format: format.combine(
            format.colorize(),
            format.printf(({timestamp, level, message}) => 
                `[${timestamp}] ${level}: ${message}`
            ) 

        )
    }), 
    new transports.File({filename:"logs/error.log", level:"error", maxsize:5242880, maxFiles:5}),
    new transports.File({filename:"logs/allLogs.log", maxsize:5242880, maxFiles:5})]
})

export default logger