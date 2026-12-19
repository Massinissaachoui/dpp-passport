import { describe, it, expect } from 'vitest'
import request from 'supertest'
import mongoose from 'mongoose'

import app from '../src/app.js'
import User from '../src/models/user.model.js'
import RoleRequest from '../src/models/roleRequest.model.js'
import { loginAs } from './helpers.js'


const BASE = '/api/v1/role-requests'

/* ------------------------------ outils ---------------------------- */

const JUSTIFICATION =
    "Je suis technicien certifié et j'interviens sur des batteries de traction depuis cinq ans."

const payload = (overrides = {}) => ({
    requestedRole: 'TECHNICIAN',
    justification: JUSTIFICATION,
    documentUrl: 'https://exemple.test/certificat.pdf',
    ...overrides,
})

// Insère une demande directement en base, sans passer par l'API.
const seedRequest = (userId, overrides = {}) =>
    RoleRequest.create({
        userId,
        requestedRole: 'TECHNICIAN',
        justification: JUSTIFICATION,
        ...overrides,
    })

/* =================================================================== *
 *  H — DÉPÔT D'UNE DEMANDE
 * =================================================================== */

describe(`POST ${BASE} — dépôt d'une demande`, () => {
    it("H1 — un consommateur dépose une demande (201)", async () => {
        const { user, token } = await loginAs('CONSUMER')

        const res = await request(app)
            .post(BASE)
            .set('Authorization', `Bearer ${token}`)
            .send(payload())

        expect(res.status).toBe(201)

        const inDb = await RoleRequest.findOne({ userId: user._id })
        expect(inDb).not.toBeNull()
        expect(inDb.requestedRole).toBe('TECHNICIAN')
        expect(inDb.status).toBe('PENDING')
    })

    it("H2 — refuse une requête sans jeton (401)", async () => {
        const res = await request(app).post(BASE).send(payload())

        expect(res.status).toBe(401)
    })

    it("H3 — refuse une seconde demande tant que la première est en attente (409)", async () => {
        const { token } = await loginAs('CONSUMER')

        const premiere = await request(app)
            .post(BASE)
            .set('Authorization', `Bearer ${token}`)
            .send(payload())
        expect(premiere.status).toBe(201)

        const seconde = await request(app)
            .post(BASE)
            .set('Authorization', `Bearer ${token}`)
            .send(payload({ requestedRole: 'RECYCLER' }))

        expect(seconde.status).toBe(409)
    })

    it("H4 — refuse un rôle hors de la liste autorisée (400)", async () => {
        const { token } = await loginAs('CONSUMER')

        const res = await request(app)
            .post(BASE)
            .set('Authorization', `Bearer ${token}`)
            .send(payload({ requestedRole: 'AUDITOR' }))

        expect(res.status).toBe(400)
    })

    it("H5 — refuse une élévation directe via le champ ADMIN (400)", async () => {
        const { token } = await loginAs('CONSUMER')

        const res = await request(app)
            .post(BASE)
            .set('Authorization', `Bearer ${token}`)
            .send(payload({ requestedRole: 'ADMIN' }))

        expect(res.status).toBe(400)
    })

    it("H6 — ignore un statut imposé dans la requête", async () => {
        const { user, token } = await loginAs('CONSUMER')

        const res = await request(app)
            .post(BASE)
            .set('Authorization', `Bearer ${token}`)
            .send(payload({ status: 'APPROVED' }))

        // Soit Joi rejette la clé interdite, soit le service l'ignore.
        if (res.status === 201) {
            const inDb = await RoleRequest.findOne({ userId: user._id })
            expect(inDb.status).toBe('PENDING')
        } else {
            expect(res.status).toBe(400)
        }
    })

    it("H7 — rattache la demande au porteur du jeton, pas au userId envoyé", async () => {
        const { user, token } = await loginAs('CONSUMER')
        const autre = await loginAs('CONSUMER')

        const res = await request(app)
            .post(BASE)
            .set('Authorization', `Bearer ${token}`)
            .send(payload({ userId: autre.user._id.toString() }))

        if (res.status === 201) {
            const inDb = await RoleRequest.findOne({ userId: user._id })
            expect(inDb).not.toBeNull()

            // La demande ne doit en aucun cas être attribuée à l'autre compte.
            const usurpee = await RoleRequest.findOne({ userId: autre.user._id })
            expect(usurpee).toBeNull()
        } else {
            expect(res.status).toBe(400)
        }
    })

    it("H8 — refuse une justification trop courte (400)", async () => {
        const { token } = await loginAs('CONSUMER')

        const res = await request(app)
            .post(BASE)
            .set('Authorization', `Bearer ${token}`)
            .send(payload({ justification: 'Trop court' }))

        expect(res.status).toBe(400)
    })

    it("H9 — refuse le dépôt à un utilisateur qui détient déjà un rôle métier (403)", async () => {
        const { token } = await loginAs('TECHNICIAN')

        const res = await request(app)
            .post(BASE)
            .set('Authorization', `Bearer ${token}`)
            .send(payload({ requestedRole: 'RECYCLER' }))

        expect(res.status).toBe(403)
    })
})

/* =================================================================== *
 *  L — LISTE ADMINISTRATEUR
 * =================================================================== */

describe(`GET ${BASE} — liste administrateur`, () => {
    it("L1 — un administrateur obtient la liste (200)", async () => {
        const consumer = await loginAs('CONSUMER')
        await seedRequest(consumer.user._id)

        const { token } = await loginAs('ADMIN')

        const res = await request(app).get(BASE).set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(200)
    })

    it("L2 — refuse l'accès à un consommateur (403)", async () => {
        const { token } = await loginAs('CONSUMER')

        const res = await request(app).get(BASE).set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(403)
    })

    it("L3 — refuse l'accès à un technicien (403)", async () => {
        const { token } = await loginAs('TECHNICIAN')

        const res = await request(app).get(BASE).set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(403)
    })

    it("L4 — refuse une requête sans jeton (401)", async () => {
        const res = await request(app).get(BASE)

        expect(res.status).toBe(401)
    })

    it("L5 — renvoie une liste vide sans erreur quand aucune demande n'existe", async () => {
        const { token } = await loginAs('ADMIN')

        const res = await request(app).get(BASE).set('Authorization', `Bearer ${token}`)

        // Le piège classique : un total lu dans count[0].total alors que
        // l'agrégat renvoie un tableau vide, d'où un 500 au lieu d'un 200.
        expect(res.status).toBe(200)
        expect(JSON.stringify(res.body)).toContain('0')
    })

    it("L6 — filtre par statut", async () => {
        const premier = await loginAs('CONSUMER')
        const second = await loginAs('CONSUMER')

        await seedRequest(premier.user._id)
        await seedRequest(second.user._id, { status: 'REJECTED', decisionReason: 'Pièce illisible' })

        const { token } = await loginAs('ADMIN')

        const res = await request(app)
            .get(`${BASE}?status=REJECTED`)
            .set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(200)
        expect(JSON.stringify(res.body)).not.toContain('PENDING')
    })

    it("L7 — joint l'identité du demandeur à chaque demande", async () => {
        const consumer = await loginAs('CONSUMER')
        await seedRequest(consumer.user._id)

        const { token } = await loginAs('ADMIN')

        const res = await request(app).get(BASE).set('Authorization', `Bearer ${token}`)

        // L'administrateur doit voir qui demande, sinon il décide à l'aveugle.
        expect(JSON.stringify(res.body)).toContain(consumer.user.email)
    })

    it("L8 — n'expose jamais l'empreinte du mot de passe du demandeur", async () => {
        const consumer = await loginAs('CONSUMER')
        await seedRequest(consumer.user._id)

        const { token } = await loginAs('ADMIN')

        const res = await request(app).get(BASE).set('Authorization', `Bearer ${token}`)

        expect(JSON.stringify(res.body)).not.toContain('passwordHash')
    })
})

/* =================================================================== *
 *  D — DÉCISION
 * =================================================================== */

describe(`PATCH ${BASE}/:id — décision`, () => {
    it("D1 — l'approbation promeut réellement l'utilisateur", async () => {
        const consumer = await loginAs('CONSUMER')
        const demande = await seedRequest(consumer.user._id, { requestedRole: 'RECYCLER' })

        const { token } = await loginAs('ADMIN')

        const res = await request(app)
            .patch(`${BASE}/${demande._id}`)
            .set('Authorization', `Bearer ${token}`)
            .send({ status: 'APPROVED' })

        expect(res.status).toBe(200)

        // Le test central de toute la fonctionnalité.
        const userApres = await User.findById(consumer.user._id)
        expect(userApres.role).toBe('RECYCLER')

        const demandeApres = await RoleRequest.findById(demande._id)
        expect(demandeApres.status).toBe('APPROVED')
        expect(demandeApres.reviewedAt).toBeInstanceOf(Date)
        expect(demandeApres.reviewedBy).not.toBeNull()
    })

    it("D2 — le refus ne change pas le rôle et conserve le motif", async () => {
        const consumer = await loginAs('CONSUMER')
        const demande = await seedRequest(consumer.user._id)

        const { token } = await loginAs('ADMIN')

        const res = await request(app)
            .patch(`${BASE}/${demande._id}`)
            .set('Authorization', `Bearer ${token}`)
            .send({ status: 'REJECTED', decisionReason: 'Certificat expiré depuis 2024' })

        expect(res.status).toBe(200)

        const userApres = await User.findById(consumer.user._id)
        expect(userApres.role).toBe('CONSUMER')

        const demandeApres = await RoleRequest.findById(demande._id)
        expect(demandeApres.status).toBe('REJECTED')
        expect(demandeApres.decisionReason).toBe('Certificat expiré depuis 2024')
    })

    it("D3 — refuse de traiter deux fois la même demande (409)", async () => {
        const consumer = await loginAs('CONSUMER')
        const demande = await seedRequest(consumer.user._id)

        const { token } = await loginAs('ADMIN')

        await request(app)
            .patch(`${BASE}/${demande._id}`)
            .set('Authorization', `Bearer ${token}`)
            .send({ status: 'APPROVED' })

        const res = await request(app)
            .patch(`${BASE}/${demande._id}`)
            .set('Authorization', `Bearer ${token}`)
            .send({ status: 'REJECTED', decisionReason: 'Changement d\'avis' })

        expect(res.status).toBe(409)
    })

    it("D4 — refuse une décision prise par un non-administrateur (403)", async () => {
        const consumer = await loginAs('CONSUMER')
        const demande = await seedRequest(consumer.user._id)

        const technicien = await loginAs('TECHNICIAN')

        const res = await request(app)
            .patch(`${BASE}/${demande._id}`)
            .set('Authorization', `Bearer ${technicien.token}`)
            .send({ status: 'APPROVED' })

        expect(res.status).toBe(403)

        // Et surtout : aucune promotion ne doit avoir eu lieu.
        const userApres = await User.findById(consumer.user._id)
        expect(userApres.role).toBe('CONSUMER')
    })

    it("D5 — refuse une décision sur une demande inexistante (404)", async () => {
        const { token } = await loginAs('ADMIN')
        const idInexistant = new mongoose.Types.ObjectId()

        const res = await request(app)
            .patch(`${BASE}/${idInexistant}`)
            .set('Authorization', `Bearer ${token}`)
            .send({ status: 'APPROVED' })

        expect(res.status).toBe(404)
    })

    it("D6 — refuse un identifiant malformé (400)", async () => {
        const { token } = await loginAs('ADMIN')

        const res = await request(app)
            .patch(`${BASE}/pas-un-objectid`)
            .set('Authorization', `Bearer ${token}`)
            .send({ status: 'APPROVED' })

        expect(res.status).toBe(400)
    })

    it("D7 — refuse un statut de décision invalide (400)", async () => {
        const consumer = await loginAs('CONSUMER')
        const demande = await seedRequest(consumer.user._id)

        const { token } = await loginAs('ADMIN')

        const res = await request(app)
            .patch(`${BASE}/${demande._id}`)
            .set('Authorization', `Bearer ${token}`)
            .send({ status: 'PENDING' })

        expect(res.status).toBe(400)
    })

    it("D8 — refuse un refus sans motif (400)", async () => {
        const consumer = await loginAs('CONSUMER')
        const demande = await seedRequest(consumer.user._id)

        const { token } = await loginAs('ADMIN')

        const res = await request(app)
            .patch(`${BASE}/${demande._id}`)
            .set('Authorization', `Bearer ${token}`)
            .send({ status: 'REJECTED' })

        expect(res.status).toBe(400)
    })

    it("D9 — libère la voie pour une nouvelle demande après un refus", async () => {
        const consumer = await loginAs('CONSUMER')
        const demande = await seedRequest(consumer.user._id)

        const admin = await loginAs('ADMIN')
        await request(app)
            .patch(`${BASE}/${demande._id}`)
            .set('Authorization', `Bearer ${admin.token}`)
            .send({ status: 'REJECTED', decisionReason: 'Document non conforme' })

        // La demande refusée n'est plus PENDING : un nouveau dépôt doit passer.
        const res = await request(app)
            .post(BASE)
            .set('Authorization', `Bearer ${consumer.token}`)
            .send(payload())

        expect(res.status).toBe(201)
    })
})

/* =================================================================== *
 *  M — SUIVI PERSONNEL
 * =================================================================== */

describe(`GET ${BASE}/me — suivi personnel`, () => {
    it("M1 — l'utilisateur consulte ses propres demandes (200)", async () => {
        const { user, token } = await loginAs('CONSUMER')
        await seedRequest(user._id)

        const res = await request(app).get(`${BASE}/me`).set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(200)
        expect(JSON.stringify(res.body)).toContain('TECHNICIAN')
    })

    it("M2 — refuse une requête sans jeton (401)", async () => {
        const res = await request(app).get(`${BASE}/me`)

        expect(res.status).toBe(401)
    })

    it("M3 — ne renvoie jamais la demande d'un autre compte", async () => {
        const moi = await loginAs('CONSUMER')
        const autre = await loginAs('CONSUMER')

        await seedRequest(autre.user._id, { requestedRole: 'RECYCLER' })

        const res = await request(app)
            .get(`${BASE}/me`)
            .set('Authorization', `Bearer ${moi.token}`)

        expect(res.status).toBe(200)
        expect(JSON.stringify(res.body)).not.toContain(autre.user._id.toString())
    })

    it("M4 — répond sans erreur quand l'utilisateur n'a aucune demande", async () => {
        const { token } = await loginAs('CONSUMER')

        const res = await request(app).get(`${BASE}/me`).set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(200)
    })

    it("M5 — n'expose pas l'identité de l'administrateur décisionnaire", async () => {
        const consumer = await loginAs('CONSUMER')
        const demande = await seedRequest(consumer.user._id)

        const admin = await loginAs('ADMIN')
        await request(app)
            .patch(`${BASE}/${demande._id}`)
            .set('Authorization', `Bearer ${admin.token}`)
            .send({ status: 'REJECTED', decisionReason: 'Pièce justificative absente' })

        const res = await request(app)
            .get(`${BASE}/me`)
            .set('Authorization', `Bearer ${consumer.token}`)

        expect(JSON.stringify(res.body)).not.toContain(admin.user._id.toString())
        expect(JSON.stringify(res.body)).not.toContain('reviewedBy')
    })
})