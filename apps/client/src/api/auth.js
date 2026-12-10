import api from "./client";


export async function register(payload){
    const response = await api.post("/auth/register", payload);
    return response.data.data.user
}