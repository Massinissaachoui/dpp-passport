import Product from '../../../models/product.model.js'
import AppError from '../../../utils/AppError.js';
import deepMerge from '../../../utils/deepMerge.js';
import logger from '../../../config/logger.js';

export async function create(data){
    const product = await Product.create(data);

    logger.info(`Produit créé ${product._id} — ${product.name}`);

    return {product}
}

export async function list(){
    const products = await Product.find({}).select("-__v").sort({updatedAt: -1});

    return{products}
}

export async function update(id, data){
    const product = await Product.findById(id);
    if(!product) throw new AppError("Le produit n'existe pas",404);

    deepMerge(data, product);
    
    await product.save();

    logger.info(`Produit ${product._id} modifié — champs : ${Object.keys(data).join(", ")}`);

    return {product}

}

export async function getProductById(id){
    const product = await Product.findById(id).select("-__v");
    if(!product) throw new AppError("Le produit n'existe pas",404);

    return {product}
}