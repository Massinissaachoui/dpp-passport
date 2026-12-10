import mongoose from 'mongoose'

const { Schema } = mongoose; //Permet de definir le schema pour le modele


/**
 * ProductSchema — Modèle de produit (batterie EV)
 * Représente le type de produit, pas l'unité physique.
 * Une instance Product → plusieurs Passport (unités physiques).
 */

const ProductSchema = new Schema({
    name: {
        type : String,
        required : [true, 'Le nom est obligatoire'],
        trim : true
    },

    brand: {
        type: String,
        required: [true, 'La marque est obligatoire'],
        trim: true
    },

    category: {
        type: String,
        required: [true, 'La categorie est obligatoire'],
        enum:  ['EV Battery', 'Industrial Battery', 'Stationary Storage'],
        trim: true
    },

    model: {
        type: String,
        required :[true, 'Le modele est obligatoire'],
        trim: true
    },
    
    year:        { type: Number, min: 2000, max: 2100 },
    reference:   { type: String, trim: true },
    description: { type: String, trim: true },
},
{
    timestamps: true, // createdAt + updatedAt automatiques
    collection: 'products' //nommer la collection products
}
)

ProductSchema.index({ brand: 1, model: 1 })

export default mongoose.model('Product', ProductSchema)