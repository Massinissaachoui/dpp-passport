import logger from '../../../config/logger.js';
import * as passportService from './passport.service.js';


export async function getById(req, res){
    const {id} = req.params;
    const {role} = req.user;

    const passport = await passportService.getById(id, role);

    res.status(200).json({
        status: "success",
        data: passport
    });
}

export async function create(req, res, next){
    const passport = await passportService.create(req.body, req.user);

    res.status(201).json({
        status: "succees",
        data: passport
    })

}

export async function update(req, res, next){
    const {id} = req.params;

    const passport = await passportService.update(id, req.body, req.user);

    res.status(200).json({
        status: "success",
        data: passport
    })
}

export async function updateStatus(req, res, next){
    const {id} = req.params;
    const passport = await passportService.updateStatus(id, req.body.status, req.user)

    res.status(200).json({
        status: "success",
        data: passport
    })
}

export async function addEvent(req, res, next){
    const {id} = req.params;
    const passport = await passportService.addEvent(id, req.body, req.user);

    res.status(201).json({
        status: "success",
        data: passport
    })
}


export async function list(req, res, next){
    const result = await passportService.list(req.validatedQuery);

    res.status(200).json({
        status: "success",
        data: result
    })
}

export async function getPublicByUpi(req, res, next){
    const {upi} = req.params;
    const result = await passportService.getPublicByUpi(upi);

    res.status(200).json({
        status: "success",
        data: result
    })
}

export async function getInterventions(req, res, next){
    const user_id = req.user.id;
    const result = await passportService.getInterventions(user_id);

    res.status(200).json({
        status: "success",
        data: result
    })
}