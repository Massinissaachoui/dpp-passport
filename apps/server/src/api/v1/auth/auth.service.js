import User from "../../../models/user.model.js";
import bcrypt from "bcryptjs";
import logger from "../../../config/logger.js";
import AppError from "../../../utils/AppError.js";
import jwt from 'jsonwebtoken'
import crypto from 'node:crypto'

//nettoyer les données
const sanitize = (userDoc)=>{
    const {passwordHash, refreshTokenHash, __v, ...safe} =userDoc.toObject();
    return safe
} 

//Inscription et création de compte publique

export async function register({email, password, firstName, lastName}){
    //normaliser le courriel, mongoose trim juste a l'écriture
    const normalizedEmail = email.trim().toLowerCase();

    //verifier l'unicité du courriel et récuperer uniquement l'objet pas de fonctionnalité de mongoose
    const existing = await User.findOne({email: normalizedEmail}).lean();

    if(existing){
        throw new AppError("Un compte existe déjà avec ce courriel",409)
    }

    const passwordHash = await bcrypt.hash(password, Number(process.env.BCRYPT_SALT))

    const userData = {
        email: normalizedEmail,
        passwordHash,
        firstName,
        lastName,
    }

    try{
        const user = await User.create(userData);
        logger.info(`Utilisateur ${user._id} crée`);
        return sanitize(user)
    }catch(err){
        if(err.code === 11000){
            throw new AppError("Un compte existe déjà avec ce courriel", 409)
        }
        throw err;
    }
}

//Géneration de token 
const generateTokens = (user, rememberMe, jti=crypto.randomUUID())=>{
    const accessToken = jwt.sign(
        {sub: user._id.toString(), role: user.role, jti: jti}, 
        process.env.JWT_SECRET, 
        {expiresIn: process.env.JWT_EXPIRES_IN}
    );

    const refreshToken = jwt.sign(
        {sub: user._id.toString(), rememberMe: Boolean(rememberMe), jti:jti}, 
        process.env.JWT_REFRESH_SECRET,  
        {expiresIn: rememberMe ? process.env.JWT_REFRESH_EXPIRES_IN : process.env.JWT_REFRESH_SHORT_EXPIRES_IN}
    );

    const refreshMaxAge = true ?  jwt.decode(refreshToken).exp * 1000 - Date.now() : undefined;
    return {accessToken, refreshToken, refreshMaxAge}
}

//hasher le token stocké en bdd
const hashToken = (token)=>
    crypto.createHash("sha256").update(token).digest("hex")


//Connexion a un compte existant
export async function login({email, password},rememberMe, ip){
    const emailStandardized = email.toLowerCase().trim();
    const user = await User.findOne({email: emailStandardized}).select("+passwordHash +refreshTokenHash");

    if(!user){
        logger.warn(`Connexion échouée — courriel inconnu : ${emailStandardized} — ${ip}`);
        throw new AppError('Identifiants invalides', 401);
    }

    if(!user.isActive){
        logger.warn(`Connexion échouée — compte désactivé : ${user._id} — ${ip}`);
        throw new AppError('Identifiants invalides', 401);
    }

    const isValid = await bcrypt.compare(password, user.passwordHash);
        
    if(!isValid){
        logger.warn(`Connexion échouée — mot de passe incorrect : ${user._id} — ${ip}`);
        throw new AppError('Identifiants invalides', 401);
    }

    const {accessToken, refreshToken, refreshMaxAge} = generateTokens(user, rememberMe);

    user.refreshTokenHash.push(hashToken(refreshToken));

    user.lastLogin = new Date();

    const userData = sanitize(await user.save());

    logger.info(`Connexion réussie : ${user._id} — ${user.role} — ${ip}`);

    return {user: userData ,accessToken, refreshToken, refreshMaxAge}
}


export async function refresh(refreshToken, ip) {
    if (!refreshToken) throw new AppError("Session expirée", 401);

    let payload;
    try {
        payload = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    } catch (err) {
        logger.warn(`Rafraîchissement refusé — ${err.name} — ${ip}`);
        throw new AppError("Session expirée", 401);
    }

    const user = await User.findById(payload.sub).select("+refreshTokenHash");

    if (!user || !user.isActive || user.refreshTokenHash.length === 0) {
        logger.warn(`Rafraîchissement refusé — compte absent, inactif ou sans session — ${payload.sub} — ${ip}`);
        throw new AppError("Session expirée", 401);
    }

    const currentHash = hashToken(refreshToken);

    // Signature valide mais empreinte absente du tableau : le jeton a été rejoué
    if (!user.refreshTokenHash.includes(currentHash)) {
        logger.error(`Rejeu de jeton détecté — toutes les sessions coupées — ${user._id} — ${ip}`);
        user.refreshTokenHash = [];
        await user.save();
        throw new AppError("Session expirée", 401);
    }

    const { accessToken, refreshToken: newRefreshToken, refreshMaxAge  } = generateTokens(user, payload.rememberMe); 

    user.refreshTokenHash = [
        ...user.refreshTokenHash.filter(hash => hash !== currentHash),
        hashToken(newRefreshToken)
    ];

    await user.save();

    return {user: sanitize(user), accessToken, refreshToken: newRefreshToken, refreshMaxAge };
}

export async function logout(userId, refreshToken, ip){
    if(!refreshToken) return;

    const currentHash = hashToken(refreshToken);
    const user = await User.findByIdAndUpdate(userId, {$pull:{refreshTokenHash: currentHash}});

    logger.info(`L'utilisateur ${user._id} - ${ip} a été déconnecté`);
}