import { createContext, useContext, useState, useEffect, useRef } from "react";
import api, { setOnSessionExpired } from '../api/client.js';
import { setToken } from "../api/client.js";

const authContext = createContext();

export function AuthProvider({children}){

    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const hasRefreshed = useRef(false);

    async function login(email, password, rememberMe){
        const response = await api.post("/auth/login", {email, password, rememberMe});
        setUser(response.data.data.user);
        setToken(response.data.data.accessToken);
    }

    async function logout(){
       try{
            await api.post("auth/logout");
       }finally{
            setUser(null);
            setToken(null);
       }
    };

    useEffect(() => { setOnSessionExpired(logout) }, []); //Affecter la valeur

    useEffect(()=>{

        if (hasRefreshed.current) return;
        hasRefreshed.current = true; 
        async function refreshToken(){
            try{
                const response = await api.post("/auth/refresh");
                setToken(response.data.data.accessToken);
                setUser(response.data.data.user);
            }catch(err){
    
            }finally{
                setIsLoading(false);
            }
        }

        refreshToken();
    },[]);

    return(
        <authContext.Provider value={{user, isLoading, login, logout}}>
            {children}
        </authContext.Provider>
    )
}


export function useAuth(){
    return useContext(authContext)
}