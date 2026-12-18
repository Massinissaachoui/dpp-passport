import { describe, it, expect, beforeEach } from 'vitest'
import request from 'supertest'
import jwt from 'jsonwebtoken'

import app from '../src/app.js'
import User from '../src/models/user.model.js'
import { makeUser, TEST_PASSWORD } from './factories.js'


const COOKIE_NAME = 'refreshToken'
const BASE = '/api/v1/auth'

/* ------------------------------ outils ---------------------------- */

// Supertest renvoie un TABLEAU de chaînes Set-Cookie, une par cookie.
const setCookies = (res) => res.headers['set-cookie'] ?? []

// Retrouve la chaîne complète du cookie de rafraîchissement.
const refreshCookie = (res) =>
    setCookies(res).find((c) => c.startsWith(`${COOKIE_NAME}=`))

// Extrait la seule valeur du jeton : "nom=valeur; Path=/; HttpOnly" -> "valeur"
const cookieValue = (cookie) => cookie.split(';')[0].split('=')[1]

// Le jeton d'accès, quelle que soit l'enveloppe de ta réponse.
const accessTokenOf = (res) => res.body.accessToken ?? res.body.data?.accessToken

// Corps d'inscription valide, avec un courriel unique à chaque appel.
let seq = 0
const registerPayload = (overrides = {}) => {
    seq += 1
    return {
        email: `nouveau.compte.${seq}@dpp.ca`,
        password: TEST_PASSWORD,
        firstName: 'Camille',
        lastName: 'Tremblay',
        ...overrides,
    }
}

// Crée un utilisateur en base et le connecte. Renvoie la réponse brute,
// pour que les tests puissent lire le cookie ET le jeton d'accès.
const createAndLogin = async ({ rememberMe = false, ...overrides } = {}) => {
    const user = await User.create(await makeUser(overrides))

    const res = await request(app)
        .post(`${BASE}/login`)
        .send({ email: user.email, password: TEST_PASSWORD, rememberMe })

    if (res.status !== 200) {
        throw new Error(`Connexion impossible (${res.status}) : ${JSON.stringify(res.body)}`)
    }

    return { user, res }
}

/* =================================================================== *
 *  R — INSCRIPTION
 * =================================================================== */

describe(`POST ${BASE}/register — inscription`, () => {
    it("R1 — crée le compte et le persiste en base", async () => {
        const payload = registerPayload()

        const res = await request(app).post(`${BASE}/register`).send(payload)

        expect(res.status).toBe(201)

        const inDb = await User.findOne({ email: payload.email })
        expect(inDb).not.toBeNull()
        expect(inDb.firstName).toBe(payload.firstName)
    })

    it("R2 — ne renvoie jamais les empreintes de mot de passe ni de session", async () => {
        const res = await request(app).post(`${BASE}/register`).send(registerPayload())

        const body = JSON.stringify(res.body)
        expect(body).not.toContain('passwordHash')
        expect(body).not.toContain('refreshTokenHash')
        expect(body).not.toContain(TEST_PASSWORD)
    })

    it("R3 — refuse un courriel déjà utilisé (409)", async () => {
        const payload = registerPayload()

        await request(app).post(`${BASE}/register`).send(payload)
        const res = await request(app).post(`${BASE}/register`).send(payload)

        expect(res.status).toBe(409)
    })

    it("R4 — normalise le courriel en minuscules et sans espaces", async () => {
        const payload = registerPayload({ email: '  Marie.DUBOIS@DPP.CA  ' })

        const res = await request(app).post(`${BASE}/register`).send(payload)
        expect(res.status).toBe(201)

        const inDb = await User.findOne({ email: 'marie.dubois@dpp.ca' })
        expect(inDb).not.toBeNull()
    })

    it("R5 — ignore un rôle imposé dans la requête", async () => {
        const payload = registerPayload({ role: 'ADMIN' })

        const res = await request(app).post(`${BASE}/register`).send(payload)

        // Deux comportements acceptables : Joi rejette la clé interdite (400),
        // ou le service l'ignore. Dans les deux cas, aucun ADMIN ne doit exister.
        if (res.status === 201) {
            const inDb = await User.findOne({ email: payload.email })
            expect(inDb.role).toBe('CONSUMER')
        } else {
            expect(res.status).toBe(400)
        }
    })
})

/* =================================================================== *
 *  A — CONNEXION
 * =================================================================== */

describe(`POST ${BASE}/login — connexion`, () => {
    it("A1 — renvoie un jeton d'accès et pose le cookie de rafraîchissement", async () => {
        const user = await User.create(await makeUser())

        const res = await request(app)
            .post(`${BASE}/login`)
            .send({ email: user.email, password: TEST_PASSWORD })

        expect(res.status).toBe(200)
        expect(accessTokenOf(res)).toBeTruthy()
        expect(refreshCookie(res)).toBeDefined()
    })

    it("A2 — refuse un mot de passe incorrect (401)", async () => {
        const user = await User.create(await makeUser())

        const res = await request(app)
            .post(`${BASE}/login`)
            .send({ email: user.email, password: 'MauvaisMotDePasse!99' })

        expect(res.status).toBe(401)
    })

    it("A3 — renvoie le même message pour un courriel inconnu que pour un mot de passe faux", async () => {
        const user = await User.create(await makeUser())

        const mauvaisMdp = await request(app)
            .post(`${BASE}/login`)
            .send({ email: user.email, password: 'MauvaisMotDePasse!99' })

        const courrielInconnu = await request(app)
            .post(`${BASE}/login`)
            .send({ email: 'personne@dpp.ca', password: TEST_PASSWORD })

        expect(courrielInconnu.status).toBe(mauvaisMdp.status)
        // Propriété de sécurité : l'API ne doit pas révéler quels comptes existent.
        expect(courrielInconnu.body.message).toBe(mauvaisMdp.body.message)
    })

    it("A4 — refuse un compte désactivé (401)", async () => {
        const user = await User.create(await makeUser({ isActive: false }))

        const res = await request(app)
            .post(`${BASE}/login`)
            .send({ email: user.email, password: TEST_PASSWORD })

        expect(res.status).toBe(401)
    })

    it("A5 — pose un cookie HttpOnly", async () => {
        const { res } = await createAndLogin()

        expect(refreshCookie(res)).toContain('HttpOnly')
    })

    it("A6 — ajoute une durée de vie au cookie quand « se souvenir de moi » est actif", async () => {
        const { res } = await createAndLogin({ rememberMe: true })
        console.log(`[DEBUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUG] ${refreshCookie(res)}`)
        expect(refreshCookie(res)).toMatch(/Max-Age=\d+/i)
    })

    it("A7 — met à jour la date de dernière connexion", async () => {
        const { user } = await createAndLogin()

        const inDb = await User.findById(user._id)
        expect(inDb.lastLogin).toBeInstanceOf(Date)
    })
})

/* =================================================================== *
 *  T — RAFRAÎCHISSEMENT
 * =================================================================== */
/*
describe(`POST ${BASE}/refresh — rafraîchissement`, () => {
    it("T1 — refuse une requête sans cookie (401)", async () => {
        const res = await request(app).post(`${BASE}/refresh`)

        expect(res.status).toBe(401)
    })

    it("T2 — délivre un nouveau jeton d'accès à partir d'un cookie valide", async () => {
        const { res: connexion } = await createAndLogin()

        const res = await request(app)
            .post(`${BASE}/refresh`)
            .set('Cookie', setCookies(connexion))

        expect(res.status).toBe(200)
        expect(accessTokenOf(res)).toBeTruthy()
    })

    it("T3 — fait tourner le jeton de rafraîchissement", async () => {
        const { res: connexion } = await createAndLogin()
        const ancien = cookieValue(refreshCookie(connexion))

        const res = await request(app)
            .post(`${BASE}/refresh`)
            .set('Cookie', setCookies(connexion))

        const nouveau = cookieValue(refreshCookie(res))
        expect(nouveau).toBeTruthy()
        expect(nouveau).not.toBe(ancien)
    })

    it("T4 — détecte le rejeu d'un ancien jeton et coupe toutes les sessions", async () => {
        const { user, res: connexion } = await createAndLogin()

        // Premier rafraîchissement : légitime.
        await request(app).post(`${BASE}/refresh`).set('Cookie', setCookies(connexion))

        // Second avec le MÊME cookie : le jeton a déjà été consommé.
        const rejeu = await request(app)
            .post(`${BASE}/refresh`)
            .set('Cookie', setCookies(connexion))

        expect(rejeu.status).toBe(401)

        // Toutes les sessions de l'utilisateur doivent avoir été révoquées.
        const inDb = await User.findById(user._id).select('+refreshTokenHash')
        expect(inDb.refreshTokenHash).toHaveLength(0)
    })

    it("T5 — refuse un jeton signé avec un autre secret (401)", async () => {
        const { user } = await createAndLogin()

        const faux = jwt.sign(
            { sub: user._id.toString(), rememberMe: false },
            'un-secret-qui-nest-pas-le-tien',
            { expiresIn: '7d' },
        )

        const res = await request(app)
            .post(`${BASE}/refresh`)
            .set('Cookie', [`${COOKIE_NAME}=${faux}`])

        expect(res.status).toBe(401)
    })

    it("T6 — conserve la durée de vie du cookie après rafraîchissement", async () => {
        const { res: connexion } = await createAndLogin({ rememberMe: true })

        const res = await request(app)
            .post(`${BASE}/refresh`)
            .set('Cookie', setCookies(connexion))

        // Sans Max-Age, le cookie persistant redevient un cookie de session :
        // l'utilisateur est déconnecté à la fermeture du navigateur.
        expect(refreshCookie(res)).toMatch(/Max-Age=\d+/i)
    })

    it("T7 — refuse un jeton dont l'empreinte a disparu de la base (401)", async () => {
        const { user, res: connexion } = await createAndLogin()

        await User.findByIdAndUpdate(user._id, { refreshTokenHash: [] })

        const res = await request(app)
            .post(`${BASE}/refresh`)
            .set('Cookie', setCookies(connexion))

        expect(res.status).toBe(401)
    })
})

/* =================================================================== *
 *  D — DÉCONNEXION
 * =================================================================== */
/*
describe(`POST ${BASE}/logout — déconnexion`, () => {
    it("D1 — refuse une requête sans jeton d'accès (401)", async () => {
        const res = await request(app).post(`${BASE}/logout`)

        expect(res.status).toBe(401)
    })

    it("D2 — retire l'empreinte de session de la base", async () => {
        const { user, res: connexion } = await createAndLogin()

        const res = await request(app)
            .post(`${BASE}/logout`)
            .set('Authorization', `Bearer ${accessTokenOf(connexion)}`)
            .set('Cookie', setCookies(connexion))

        expect(res.status).toBe(200)

        const inDb = await User.findById(user._id).select('+refreshTokenHash')
        expect(inDb.refreshTokenHash).toHaveLength(0)
    })

    it("D3 — rend le jeton de rafraîchissement inutilisable", async () => {
        const { res: connexion } = await createAndLogin()

        await request(app)
            .post(`${BASE}/logout`)
            .set('Authorization', `Bearer ${accessTokenOf(connexion)}`)
            .set('Cookie', setCookies(connexion))

        const res = await request(app)
            .post(`${BASE}/refresh`)
            .set('Cookie', setCookies(connexion))

        expect(res.status).toBe(401)
    })

    it("D4 — ne coupe que la session concernée", async () => {
        const user = await User.create(await makeUser())

        const premiere = await request(app)
            .post(`${BASE}/login`)
            .send({ email: user.email, password: TEST_PASSWORD })

        const seconde = await request(app)
            .post(`${BASE}/login`)
            .send({ email: user.email, password: TEST_PASSWORD })

        // On ferme la première session.
        await request(app)
            .post(`${BASE}/logout`)
            .set('Authorization', `Bearer ${accessTokenOf(premiere)}`)
            .set('Cookie', setCookies(premiere))

        // La seconde doit toujours fonctionner.
        const res = await request(app)
            .post(`${BASE}/refresh`)
            .set('Cookie', setCookies(seconde))

        expect(res.status).toBe(200)
    })
})
*/