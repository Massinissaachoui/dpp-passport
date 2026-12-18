import { describe, it, expect, beforeEach } from 'vitest'
import request from 'supertest'
import mongoose from 'mongoose'

import app from '../src/app.js'
import Passport from '../src/models/passport.model.js'
import Product from '../src/models/product.model.js'
import { loginAs } from './helpers.js'
import { makePassport, makeDraft, makeProduct, makeEvent } from './factories.js'

const BASE = '/api/v1/passport'

// ═══════════════════════════════════════════════════════════════
//  A IV-1  ·  Matrice de lecture  —  GET /:id
// ═══════════════════════════════════════════════════════════════

describe(`GET ${BASE}/:id — matrice de lecture`, () => {
    let actif, brouillon

    beforeEach(async () => {
        actif = await Passport.create(makePassport())
        brouillon = await Passport.create(makeDraft())
    })

    it('L1 — un consommateur ne reçoit ni traçabilité ni conformité complète', async () => {
        const { token } = await loginAs('CONSUMER')

        const res = await request(app)
            .get(`${BASE}/${actif._id}`)
            .set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(200)

        const p = res.body.data.passport
        expect(p.traceability).toBeUndefined()
        expect(p.compliance.technicalDocs).toBeUndefined()
        expect(p.compliance.certificates).toBeUndefined()
    })

    /*it("L2 — aucun champ performedBy n'est exposé au consommateur", async () => {
        const { user } = await loginAs('TECHNICIAN')
        actif.lifecycleEvents.push({
            ...makeEvent(),
            performedBy: user._id,
            actorRole: 'TECHNICIAN',
        })
        await actif.save()

        const { token } = await loginAs('CONSUMER')

        const res = await request(app)
            .get(`${BASE}/${actif._id}`)
            .set('Authorization', `Bearer ${token}`)

        const brut = JSON.stringify(res.body)
        expect(brut).not.toContain('performedBy')
    })*/

    it('L3 — un technicien reçoit la documentation de démontage et les consignes de sécurité', async () => {
        const { token } = await loginAs('TECHNICIAN')

        const res = await request(app)
            .get(`${BASE}/${actif._id}`)
            .set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(200)

        const p = res.body.data.passport
        expect(p.documentation.disassembly).toBeDefined()
        expect(p.substance.safeUseInfo).toBeDefined()
    })

    /*it('L4 — un recycleur reçoit les matériaux critiques, sans la documentation de réparation', async () => {
        const { token } = await loginAs('RECYCLER')

        const res = await request(app)
            .get(`${BASE}/${actif._id}`)
            .set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(200)

        const p = res.body.data.passport
        expect(p.environment.criticalMaterials).toBeDefined()
        expect(p.documentation.repair).toBeUndefined()
    })*/

    it('L5 — un auditeur reçoit toutes les sections', async () => {
        const { token } = await loginAs('AUDITOR')

        const res = await request(app)
            .get(`${BASE}/${actif._id}`)
            .set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(200)

        const p = res.body.data.passport
        expect(p.compliance.certificates).toBeDefined()
        expect(p.traceability).toBeDefined()
    })

    it("L6 — l'administrateur reçoit toutes les sections", async () => {
        const { token } = await loginAs('ADMIN')

        const res = await request(app)
            .get(`${BASE}/${actif._id}`)
            .set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(200)

        const p = res.body.data.passport
        expect(p.compliance.certificates).toBeDefined()
        expect(p.traceability).toBeDefined()
    })

    it('L7 — un brouillon est introuvable pour un consommateur', async () => {
        const { token } = await loginAs('CONSUMER')

        const res = await request(app)
            .get(`${BASE}/${brouillon._id}`)
            .set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(404)
    })

    it('L8 — un brouillon est visible par un auditeur', async () => {
        const { token } = await loginAs('AUDITOR')

        const res = await request(app)
            .get(`${BASE}/${brouillon._id}`)
            .set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(200)
    })

    it('L9 — refuse la consultation sans jeton', async () => {
        const res = await request(app).get(`${BASE}/${actif._id}`)

        expect(res.status).toBe(401)
    })

    it('L10 — refuse la consultation avec un jeton invalide', async () => {
        const res = await request(app)
            .get(`${BASE}/${actif._id}`)
            .set('Authorization', 'Bearer jeton.completement.invalide')

        expect(res.status).toBe(401)
    })

    it('L11 — renvoie 404 pour un identifiant inexistant', async () => {
        const { token } = await loginAs('AUDITOR')

        const res = await request(app)
            .get(`${BASE}/${new mongoose.Types.ObjectId()}`)
            .set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(404)
    })
})

// ═══════════════════════════════════════════════════════════════
//  A IV-2  ·  Cycle de vie  —  PATCH /:id/status
// ═══════════════════════════════════════════════════════════════

describe(`PATCH ${BASE}/:id/status — cycle de vie`, () => {
    let adminToken

    beforeEach(async () => {
        ({ token: adminToken } = await loginAs('ADMIN'))
    })

    const changer = (id, status, token) =>
        request(app)
            .patch(`${BASE}/${id}/status`)
            .set({
                Authorization: `Bearer ${token}`
            })
            .send({status: status})
         

    it('C1 — autorise brouillon vers actif', async () => {
        const p = await Passport.create(makePassport({ status: 'Draft' }))
        const res = await changer(p._id, 'Active', adminToken)
        expect(res.status).toBe(200)
    })

    it('C2 — autorise actif vers archivé', async () => {
        const p = await Passport.create(makePassport())
        const res = await changer(p._id, 'Archived', adminToken)
        expect(res.status).toBe(200)
    })

    it('C3 — autorise brouillon vers archivé', async () => {
        const p = await Passport.create(makePassport({ status: 'Draft' }))
        const res = await changer(p._id, 'Archived', adminToken)
        expect(res.status).toBe(200)
    })

    it('C4 — refuse actif vers brouillon', async () => {
        const p = await Passport.create(makePassport())
        const res = await changer(p._id, 'Draft', adminToken)
        expect(res.status).toBe(409)
    })

    it('C5 — refuse archivé vers actif', async () => {
        const p = await Passport.create(makePassport({ status: 'Archived' }))
        const res = await changer(p._id, 'Active', adminToken)
        expect(res.status).toBe(409)
    })

    it('C6 — refuse une seconde décision sur un passeport déjà archivé', async () => {
        const p = await Passport.create(makePassport())
        await changer(p._id, 'Archived', adminToken)

        const res = await changer(p._id, 'Archived', adminToken)
        expect(res.status).toBe(409)
    })

    it('C7 — refuse le changement de statut à un technicien', async () => {
        const p = await Passport.create(makePassport())
        const { token } = await loginAs('TECHNICIAN')

        const res = await changer(p._id, 'Archived', token)
        expect(res.status).toBe(403)
    })

    it('C8 — renvoie 404 pour un identifiant inexistant', async () => {
        const res = await changer(new mongoose.Types.ObjectId(), 'Archived', adminToken)
        expect(res.status).toBe(404)
    })
})

// ═══════════════════════════════════════════════════════════════
//  A IV-2  ·  Interventions  —  POST /:id/events
// ═══════════════════════════════════════════════════════════════

describe(`POST ${BASE}/:id/events — interventions`, () => {
    let actif

    beforeEach(async () => {
        actif = await Passport.create(makePassport())
    })

    const declarer = (id, body, token) =>
        request(app)
            .post(`${BASE}/${id}/events`)
            .set('Authorization', `Bearer ${token}`)
            .send(body)

    it('E1 — un technicien peut déclarer une mesure sur un passeport actif', async () => {
        const { token } = await loginAs('TECHNICIAN')

        const res = await declarer(actif._id, makeEvent(), token)
        expect(res.status).toBe(201)
    })

    it('E2 — refuse la déclaration sur un brouillon', async () => {
        const brouillon = await Passport.create(makeDraft())
        const { token } = await loginAs('TECHNICIAN')

        const res = await declarer(brouillon._id, makeEvent(), token)
        expect(res.status).toBe(409)
    })

    it('E3 — refuse la déclaration à un consommateur', async () => {
        const { token } = await loginAs('CONSUMER')

        const res = await declarer(actif._id, makeEvent(), token)
        expect(res.status).toBe(403)
    })

    it('E3b — refuse un type que le rôle ne peut pas consigner', async () => {
        const { token } = await loginAs('TECHNICIAN')

        const res = await declarer(actif._id, makeEvent({ type: 'RECYCLAGE' }), token)
        expect(res.status).toBe(403)
    })

    it('E4 — refuse un état de santé hors bornes', async () => {
        const { token } = await loginAs('TECHNICIAN')

        const res = await declarer(actif._id, makeEvent({ stateOfHealth: 150 }), token)
        expect(res.status).toBe(400)
    })

    it('E5 — refuse une date postérieure à aujourd’hui', async () => {
        const { token } = await loginAs('TECHNICIAN')

        const res = await declarer(actif._id, makeEvent({ date: '2099-01-01' }), token)
        expect(res.status).toBe(400)
    })

    it('E6 — rejette un corps comportant performedBy ou actorRole', async () => {
        const { token } = await loginAs('TECHNICIAN')

        const res = await declarer(
            actif._id,
            makeEvent({
                performedBy: new mongoose.Types.ObjectId(),
                actorRole: 'ADMIN',
            }),
            token
        )

        expect(res.status).toBe(400)
    })

    it("E7 — l'auteur enregistré est le compte appelant", async () => {
        const { user, token } = await loginAs('TECHNICIAN')

        const res = await declarer(actif._id, makeEvent(), token)
        expect(res.status).toBe(201)

        // On relit la base : la réponse est filtrée par rôle, pas la vérité.
        const enBase = await Passport.findById(actif._id)
        const dernier = enBase.lifecycleEvents.at(-1)

        expect(dernier.performedBy.toString()).toBe(user._id.toString())
        expect(dernier.actorRole).toBe('TECHNICIAN')
    })

    it('E8 — incrémente la version du passeport', async () => {
        const avant = actif.version
        const { token } = await loginAs('TECHNICIAN')

        await declarer(actif._id, makeEvent(), token)

        const enBase = await Passport.findById(actif._id)
        expect(enBase.version).toBe(avant + 1)
    })
})

// ═══════════════════════════════════════════════════════════════
//  A IV-3  ·  Accès public  —  GET /public/:upi
// ═══════════════════════════════════════════════════════════════

describe(`GET ${BASE}/public/:upi — accès public`, () => {
    it('P1 — renvoie un passeport actif sans authentification', async () => {
        const p = await Passport.create(makePassport())

        const res = await request(app).get(`${BASE}/public/${p.identification.upi}`)

        expect(res.status).toBe(200)
        expect(res.body.data.passport.identification.upi).toBe(p.identification.upi)
    })

    it('P1b — la vue publique ne contient aucune donnée réservée', async () => {
        const { user } = await loginAs('TECHNICIAN')

        const p = await Passport.create(makePassport())
        p.lifecycleEvents.push({
            ...makeEvent(),
            performedBy: user._id,
            actorRole: 'TECHNICIAN',
        })
        await p.save()

        const res = await request(app).get(`${BASE}/public/${p.identification.upi}`)
        const vue = res.body.data.passport

        // Annexe XIII : interventions et traçabilité hors du point 1.
        expect(vue.traceability).toBeUndefined()
        expect(vue.compliance.technicalDocs).toBeUndefined()
        expect(vue.compliance.certificates).toBeUndefined()
    })

    it('P2 — renvoie 404 pour un brouillon', async () => {
        const p = await Passport.create(makeDraft())

        const res = await request(app).get(`${BASE}/public/${p.identification.upi}`)

        expect(res.status).toBe(404)
    })

    it('P2b — renvoie 404 pour un passeport archivé', async () => {
        const p = await Passport.create(makePassport({ status: 'Archived' }))

        const res = await request(app).get(`${BASE}/public/${p.identification.upi}`)

        expect(res.status).toBe(404)
    })

    it('P3 — renvoie 404 pour un identifiant inexistant, sans révéler la différence', async () => {
        const brouillon = await Passport.create(makeDraft())

        const inexistant = await request(app).get(`${BASE}/public/DPP-N-EXISTE-PAS`)
        const cache = await request(app).get(`${BASE}/public/${brouillon.identification.upi}`)

        expect(inexistant.status).toBe(404)
        expect(cache.status).toBe(404)
        expect(inexistant.body.message).toBe(cache.body.message)
    })
})

// ═══════════════════════════════════════════════════════════════
//  Création et modification  —  POST / et PATCH /:id
// ═══════════════════════════════════════════════════════════════

describe(`POST ${BASE} — création`, () => {
    let adminToken, produit

    beforeEach(async () => {
        ({ token: adminToken } = await loginAs('ADMIN'))
        produit = await Product.create(makeProduct())
    })

    it('X1 — un administrateur crée un brouillon', async () => {
        const res = await request(app)
            .post(BASE)
            .set('Authorization', `Bearer ${adminToken}`)
            .send(makeDraft({ productId: produit._id.toString() }))

        expect(res.status).toBe(201)
    })

    it('X2 — refuse un produit inexistant', async () => {
        const res = await request(app)
            .post(BASE)
            .set('Authorization', `Bearer ${adminToken}`)
            .send(makeDraft({ productId: new mongoose.Types.ObjectId().toString() }))

        expect(res.status).toBe(400)
    })

    it('X3 — refuse la création à un technicien', async () => {
        const { token } = await loginAs('TECHNICIAN')

        const res = await request(app)
            .post(BASE)
            .set('Authorization', `Bearer ${token}`)
            .send(makeDraft({ productId: produit._id.toString() }))

        expect(res.status).toBe(403)
    })

    it('X4 — refuse un second passeport avec le même UPI', async () => {
        const upi = 'DPP-TEST-DOUBLON'
        await Passport.create(makePassport({ identification: { 
            upi: upi,
            gtin: '07541234000105',
            operatorId: 'CA-NEQ-1179854321',
            responsibleOperator: 'Voltera Batteries inc.',
        } }))

        const res = await request(app)
            .post(BASE)
            .set('Authorization', `Bearer ${adminToken}`)
            .send(makePassport({
                status: "Draft",
                productId: produit._id.toString(),
                identification: {
                    upi: upi,
                    gtin: '07541234000154',
                    operatorId: 'CA-NEQ-1179854321',
                    responsibleOperator: 'Voltera Batteries inc.',
                },
            }))

        expect([400, 409]).toContain(res.status)
    })
})


describe(`PATCH ${BASE}/:id — modification`, () => {
    let adminToken, actif

    beforeEach(async () => {
        ({ token: adminToken } = await loginAs('ADMIN'))
        actif = await Passport.create(makePassport())
    })

    it('M1 — un administrateur modifie un passeport actif', async () => {
        const res = await request(app)
            .patch(`${BASE}/${actif._id}`)
            .set('Authorization', `Bearer ${adminToken}`)
            .send({ substance: { safeUseInfo: 'Nouvelle consigne de sécurité.' } })

        expect(res.status).toBe(200)
    })

    it('M2 — la modification d’un passeport actif incrémente la version', async () => {
        const avant = actif.version

        await request(app)
            .patch(`${BASE}/${actif._id}`)
            .set('Authorization', `Bearer ${adminToken}`)
            .send({ substance: { safeUseInfo: 'Nouvelle consigne de sécurité.' } })

        const enBase = await Passport.findById(actif._id)
        expect(enBase.version).toBe(avant + 1)
    })

    it('M3 — refuse la modification à un auditeur', async () => {
        const { token } = await loginAs('AUDITOR')

        const res = await request(app)
            .patch(`${BASE}/${actif._id}`)
            .set('Authorization', `Bearer ${token}`)
            .send({ substance: { safeUseInfo: 'Tentative.' } })

        expect(res.status).toBe(403)
    })

    it('M4 — refuse la modification d’un passeport archivé', async () => {
        const archive = await Passport.create(makePassport({ status: 'Archived' }))

        const res = await request(app)
            .patch(`${BASE}/${archive._id}`)
            .set('Authorization', `Bearer ${adminToken}`)
            .send({ substance: { safeUseInfo: 'Tentative.' } })

        expect(res.status).toBe(409)
    })
})

// ═══════════════════════════════════════════════════════════════
//  Liste et interventions personnelles
// ═══════════════════════════════════════════════════════════════

describe(`GET ${BASE} — liste`, () => {
    let adminToken

    beforeEach(async () => {
        ({ token: adminToken } = await loginAs('ADMIN'))
    })

    it('N1 — renvoie une liste vide sans planter', async () => { 
        const res = await request(app)
            .get(BASE)
            .set('Authorization', `Bearer ${adminToken}`)
        console.log(`[DEBUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUG] ${JSON.stringify(res.body, null, 2)}`)
        expect(res.status).toBe(200)
        expect(res.body.data.total).toBe(0)
    })

    it('N2 — filtre par statut', async () => {
        await Passport.create([makePassport(), makePassport(), makeDraft()])

        const res = await request(app)
            .get(`${BASE}?status=Active`)
            .set('Authorization', `Bearer ${adminToken}`)

        expect(res.status).toBe(200)
        expect(res.body.data.total).toBe(2)
    })

    it('N3 — refuse la liste à un technicien', async () => {
        const { token } = await loginAs('TECHNICIAN')

        const res = await request(app)
            .get(BASE)
            .set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(403)
    })
})

describe(`GET ${BASE}/interventions — mes interventions`, () => {
    it('I1 — ne renvoie que les interventions du compte appelant', async () => {
        const a = await loginAs('TECHNICIAN')
        const b = await loginAs('TECHNICIAN')

        const p = await Passport.create(makePassport())
        p.lifecycleEvents.push(
            { ...makeEvent(), performedBy: a.user._id, actorRole: 'TECHNICIAN' },
            { ...makeEvent(), performedBy: b.user._id, actorRole: 'TECHNICIAN' }
        )
        await p.save()

        const res = await request(app)
            .get(`${BASE}/interventions`)
            .set('Authorization', `Bearer ${a.token}`)

        expect(res.status).toBe(200)
        expect(res.body.data.passport).toHaveLength(1)
    })

    it('I2 — refuse la consultation à un consommateur', async () => {
        const { token } = await loginAs('CONSUMER')

        const res = await request(app)
            .get(`${BASE}/interventions`)
            .set('Authorization', `Bearer ${token}`)

        expect(res.status).toBe(403)
    })
})