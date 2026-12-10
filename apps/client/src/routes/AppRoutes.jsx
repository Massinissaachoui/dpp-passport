import {Routes, Route, Navigate} from 'react-router-dom';
import LoginPage from '../features/auth/LoginPage.jsx';
import MainPage  from '../features/home/MainPage.jsx';
import { ProtectedRoute, RoleRoute } from './protectedRoute.jsx';
import AppLayout from '../components/layout/AppLayout.jsx';
import PassportDetail from '../features/passports/PassportDetail.jsx';
import BatteryLookupPage from '../features/home/BatteryLookupPage.jsx';
import ConsummerMain from '../features/home/ConsummerMain.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { navFor } from '../config/navigation.js';
import AuditorMain from '../features/home/AuditorMain.jsx';
import CreatePassport from '../features/passports/CreatePassport.jsx';
import UpdatePassport from '../features/passports/UpdatePassport.jsx';
import RegisterPage from '../features/auth/RegisterPage.jsx';
import RequestRole from '../features/roleRequests/RequestRole.jsx';
import RoleRequestList from '../features/roleRequests/RoleRequestList.jsx';
import MyRoleRequest from '../features/roleRequests/MyRoleRequest.jsx';
import PublicPassport from '../features/passports/PublicPassport.jsx';

function AppRoutes(){
    const {user} = useAuth();
    const nav = navFor(user?.role);
    
    return(
       <Routes>
            <Route path='/login' element={<LoginPage/>} />
            <Route path='/register' element={<RegisterPage/>} />
            <Route path='/public/passport/:upi' element={<PublicPassport/>} />

            <Route element={<ProtectedRoute><AppLayout/></ProtectedRoute>}>

                
                <Route path='/' element={<Navigate to={nav.items[0].to} />} />
                <Route path='/passports/:id' element={<PassportDetail/>} />
                <Route path='/habilitation/demande' element={<RequestRole/>} />
                <Route path='/habilitation/suivi' element={<MyRoleRequest/>} />

                <Route element={<RoleRoute allowedRoles={['CONSUMER']} />}>
                    <Route path='/consulter' element={<ConsummerMain/>} />
                </Route>

                <Route element={<RoleRoute allowedRoles={['TECHNICIAN', 'RECYCLER']} />}>
                    <Route path='/atelier' element={<BatteryLookupPage/>} />
                </Route>

                <Route element={<RoleRoute allowedRoles={['ADMIN', 'AUDITOR']} />}>
                    <Route path='/passports' element={<MainPage/>} />
                    <Route path='/audit' element={<AuditorMain/>} />
                </Route>

                <Route element={<RoleRoute allowedRoles={['ADMIN']} />}>
                    <Route path='/passeports/nouveau' element={<CreatePassport/>} />
                    <Route path='/modifier/:id' element={<UpdatePassport/>} />
                    <Route path='/habilitation' element={<RoleRequestList/>} />
                </Route>

            </Route>
        </Routes>
    )
}

export default AppRoutes