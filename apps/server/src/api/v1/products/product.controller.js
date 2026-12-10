import * as productService from './product.service.js';

export async function create(req, res, next){
    const result = await productService.create(req.body);

    res.status(201).json({
        status: "success", 
        data: result
    })
}

export async function list(req, res, next){
    const result = await productService.list();

    res.status(200).json({
        status: "success",
        data: result
    })
}

export async function update(req, res, next){
    const {id} = req.params;
    const result = await productService.update(id, req.body);

    res.status(200).json({
        status: "success",
        data: result
    })
}

export async function getProductById(req, res, next){
    const {id} = req.params;
    const result = await productService.getProductById(id);

    res.status(200).json({
        status: "success",
        data: result
    })
}