import api from "./client.js";

export async function listProducts(){
    const response = await api.get("/products/")

    return response.data.data.products
}