import request from 'supertest'
import app from '../src/app.js'
import User from '../src/models/user.model.js'
import { makeUser, TEST_PASSWORD } from './factories.js'

/**
 * Crée un utilisateur du rôle demandé et renvoie son jeton d'accès.
 * Renvoie aussi le document, pour comparer un performedBy par exemple.
 */
export async function loginAs(role, overrides = {}) {
    const user = await User.create(await makeUser({ role, ...overrides }))

    const login = await request(app)
        .post('/api/v1/auth/login')
        .send({ email: user.email, password: TEST_PASSWORD })

    if (login.status !== 200) {
        throw new Error(
            `Connexion impossible pour le rôle ${role} : ${login.status} ${JSON.stringify(login.body)}`
        )
    }

    return { user, token: login.body.data.accessToken }
}

/** Raccourci : ajoute l'en-tête d'authentification à une requête Supertest. */
export const auth = (token) => (req) => req.set('Authorization', `Bearer ${token}`)