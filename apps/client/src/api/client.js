import axios from 'axios'



let accessToken = null;


const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true
})

export function setToken(token){
    accessToken = token;
}

export function getToken(){
    return accessToken
}
let onSessionExpired = ()=>{};

export function setOnSessionExpired(fn){
    return onSessionExpired = fn
}

api.interceptors.request.use((config)=>{

    if(accessToken){
        config.headers.Authorization =`Bearer ${accessToken}`;
    }
    
    return config 
})

api.interceptors.response.use(null, async(error)=>{
    if(error.config._retry){
        return Promise.reject(error);
    }
    if(error.config.url === "api/v1/auth/refresh" || error.config.url === "api/v1/auth/logout"){
        if(error.response?.status === 401) await onSessionExpired(); //deconnexion
        return Promise.reject(error);
    }
    if(error.response?.status === 401){
        try{
            const response = await api.post("/auth/refresh");
            setToken(response.data.data.accessToken);
            error.config._retry = true;
            return api(error.config)
        }catch(err){
            return Promise.reject(error);
        }
    }else{
        return Promise.reject(error); //retourner une promesse rejetée
    }
})
export default api