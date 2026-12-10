import * as roleRequestService from './roleRequest.service.js';

export async function create(req, res, next){
    const rolerequest = await roleRequestService.create(req.body, req.user);

    res.status(201).json({
        status: "success",
        data: rolerequest
    })
};

export async function findMine(req, res, next){
    const result = await roleRequestService.findMine(req.user.id);

    res.status(200).json({
        status: "success",
        data: result
    })
};

export async function list(req, res, next){
    const result = await roleRequestService.list(req.validatedQuery);

    res.status(200).json({
        status: "success",
        data: result
    })
}

export async function decide(req, res, next){
    const {id} = req.params;
    const result = await roleRequestService.decide(id, req.body, req.user);

    res.status(200).json({
        status: "success",
        data: result
    })
}