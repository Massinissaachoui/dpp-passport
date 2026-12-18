import * as authService from './auth.service.js';

//avec express 5 l erreur est renvoyé au gestionnaire d erreur sans faire le next(err)
export async function login(req, res, next){
    const {rememberMe, ...credentials} = req.body;
    const {user, accessToken, refreshToken, refreshMaxAge} = await authService.login(credentials, rememberMe, req.ip);
    res.status(200)
    .cookie("refreshToken", refreshToken,{
        httpOnly: true,
        secure: process.env.NODE_ENV ==="production",
        sameSite: process.env.NODE_ENV ==="production" ? 'none' : 'lax',
        path: "/api/v1/auth",
        ...(refreshMaxAge && {maxAge: refreshMaxAge})
        
    })
    .json({
        status: "success", 
        data: {user, accessToken}
    });
}

export async function register(req, res, next){
    const user = await authService.register(req.body);
    res.status(201).json({
        status: "success",
        data: {user}
    })
}

export async function refresh(req, res, next){
    const {user, accessToken, refreshToken, refreshMaxAge} = await authService.refresh(req.cookies?.refreshToken, req.ip);
    res.status(200)
    .cookie("refreshToken", refreshToken,{
        httpOnly: true,
        secure: process.env.NODE_ENV ==="production",
        sameSite: process.env.NODE_ENV ==="production" ? 'none' : 'lax',
        path: "/api/v1/auth",
        ...(refreshMaxAge && {maxAge: refreshMaxAge})
    })
    .json({
        status: "success",
        data: {user, accessToken}
    });
}

export async function logout(req, res, next){
    await authService.logout(req.user.id, req.cookies?.refreshToken, req.ip);
    res.status(204).clearCookie("refreshToken", {
        sameSite: process.env.NODE_ENV ==="production" ? 'none' : 'lax',
        httpOnly: true, 
        path: "/api/v1/auth",
        secure: process.env.NODE_ENV === "production"
    }).send();
}