import mongoose from 'mongoose'

const {Schema} = mongoose

const AuditLogSchema = new Schema({
    passportId: {
        type: Schema.Types.ObjectId,
        ref: "Passport",
        required: true
    },

    userId: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    action: {
        type: String,
        enum :["VIEW", "CREATE", "UPDATE", "DELETE", "STATUS_CHANGE"],
        required: true
    },

    field: String, //Champs modifie

    oldValue: Schema.Types.Mixed,
    newValue: Schema.Types.Mixed,

    ipAddress: String,

    userAgent: String,

    timestamp: { type: Date, default: Date.now }

},
{ 
    collection: "auditlogs"
})

AuditLogSchema.index({ passportId: 1, timestamp: -1 })

export default mongoose.model("AuditLog", AuditLogSchema)