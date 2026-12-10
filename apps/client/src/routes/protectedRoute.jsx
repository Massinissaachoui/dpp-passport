import {Navigate, Outlet} from 'react-router-dom';
import {useAuth} from '../context/AuthContext.jsx'

export function ProtectedRoute({children}){
    const {user, isLoading} = useAuth();

    if(isLoading) return null;
    if(!user) return <Navigate to={"/login"} replace/>

    return children
}

export function RoleRoute({allowedRoles}){
    const {user, isLoading} = useAuth();

    if(isLoading) return null;
    if(!user) return <Navigate to={"/login"} replace/>
    if(!allowedRoles.includes(user.role)) return <Navigate to={"/"} replace/>

    return <Outlet/>
}