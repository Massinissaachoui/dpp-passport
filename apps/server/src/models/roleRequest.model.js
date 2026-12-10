import mongoose from "mongoose";

const {Schema} = mongoose;

const RoleRequestSchema = new Schema({
    userId:{
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },

    requestedRole:{
        type: String,
        enum: ["TECHNICIAN", "RECYCLER"],
        required: true
    },

    status: {
        type: String,
        enum: ["PENDING", "APPROVED", "REJECTED"],
        default: "PENDING",
        required: true,
        index: true
    },

    justification: {
        type: String,
        trim: true, 
        minlength: 20,
        maxlength: 2000,
        required: true
    },

    documentUrl: {
        type: String,
    },

    reviewedBy:{
        type: Schema.Types.ObjectId,
        ref: "User",
    },

    reviewedAt: Date,
    decisionReason: String

},{
    timestamps: true,
    collection:"roleRequests"
});


RoleRequestSchema.index(
    { userId: 1, status: 1 },
    { unique: true, partialFilterExpression: { status: "PENDING" } }
);

export default mongoose.model("RoleRequest", RoleRequestSchema);