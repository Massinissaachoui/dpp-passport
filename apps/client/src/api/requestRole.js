import api from "./client.js"

export async function requestRole(payload){
    const response = await api.post("/role-requests/", payload)
    return response.data.data.rolerequest
}

export async function requestList(status){
    const response = await api.get("/role-requests/", {
        params:{
            status: status
        }
    })
    return response.data.data.roleRequest
}

export async function decide(id, payload){
    const response = await api.patch(`/role-requests/${id}`, payload)
    return response.data.data.roleRequests
}

export async function myRequest(){
    const response = await api.get(`/role-requests/me`)
    return response.data.data.roleRequests
}