
import mongoose from 'mongoose';

const {Schema} = mongoose

const UserSchema = new Schema({
    email: {
        type: String,
        unique: true,
        lowercase: true,
        trim: true,
        required: [true, "Courriel obligatoire"]
    },

    passwordHash: {
        type: String,
        select: false,
        required: true
    },

    firstName: {
        type: String,
        trim: true,
        required: [true, "Le prenom est obligatoire"]
    },

    lastName: {
        type: String,
        trim: true,
        required: [true, "Le nom est obligatoire"]
    },

    role:{
        type: String,
        trim: true,
        enum: ["CONSUMER", "TECHNICIAN", "RECYCLER", "AUDITOR", "ADMIN"],
        default: "CONSUMER",

    },

    isActive:{
        type: Boolean, //soft delete desactiver
        default: true,
        required: true
    },

    lastLogin: Date, //Date et heure de la dernière connexion

    refreshTokenHash: {
        type: [String],
        select: false
    } //Hash du refresh token JWT (pour renouveler l'accès sans re-login)

},
{
    timestamps: true,
    collection: "users"
})

export default mongoose.model("User", UserSchema)