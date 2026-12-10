import api from "./client.js";

export async function listPassports(params){
    const response = await api.get("/passport", params ? {
        params: params
    } : {})
    return {passports: response.data.data.passport, total: response.data.data.total}
}

export async function getPassport(id){
    const response = await api.get(`/passport/${id}`)
    return response.data.data.passport
}

export async function getInterventions(){
    const response = await api.get("/passport/interventions/");
    return response.data.data.passport
}

export async function createPassport(data){
    const response = await api.post("/passport/",data)
    return response.data.data.passport
}

export async function updatePassport(payload,id){
    const response = await api.patch(`/passport/${id}`,payload)
    return response.data.data.passport
}

export async function changeStatus(payload, id){
    const response = await api.patch(`/passport/${id}/status`, payload)
    return response.data.data.passport
}

export async function getPublicByUpi(upi){
    const response = await api.get(`/passport/public/${upi}`)
    return response.data.data.passport
}

export async function addEvent(id, payload){
    const response = await api.post(`/passport/${id}/events`, payload)
    return response.data.data.passport
}