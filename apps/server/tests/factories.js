import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

// Compteur pour garantir des UPI uniques — l'index unique les refuserait sinon.
let seq = 0
const next = () => String(++seq).padStart(4, '0')

export const makeProduct = (overrides = {}) => ({
    name: `Batterie de traction ${next()}`,
    model: `VLT-${next()}`,
    category: 'EV Battery',
    brand: 'Voltera',
    ...overrides,
})

export const makePassport = (overrides = {}) => ({
    productId: new mongoose.Types.ObjectId(),
    status: 'Active',

    identification: {
        upi: `DPP-TEST-${next()}`,
        gtin: '07541234000105',
        operatorId: 'CA-NEQ-1179854321',
        responsibleOperator: 'Voltera Batteries inc.',
    },

    performance: {
        nominalCapacity: { value: 82, unit: 'kWh' },
    },

    compliance: {
        responsibleOperator: 'Voltera Batteries inc.',
        euDeclarationDocument: 'https://example.test/declaration.pdf',
        technicalDocs: ['https://example.test/fiche-technique.pdf'],
        certificates: [
            {
                name: 'UN 38.3',
                issuedBy: 'Bureau Veritas',
                documentUrl: 'https://example.test/un383.pdf',
            },
        ],
    },

    substance: {
        chemicals: [
            {
                name: 'Cobalt',
                casNumber: '7440-48-4',
                ceNumber: '231-158-0',
                location: 'Cathode',
                concentration: '4.2 %',
                isSvhc: true,
            },
        ],
        safeUseInfo: 'Ne pas ouvrir, percer ni écraser.',
    },

    environment: {
        carbonFootprint: { value: 3.9, unit: 'tCO2e' },
        criticalMaterials: ['Lithium', 'Cobalt'],
    },

    documentation: {
        recycling: 'https://example.test/recyclage.pdf',
        disassembly: 'https://example.test/demontage.pdf',
        repair: 'https://example.test/reparation.pdf',
    },

    traceability: {
        taric: '8507600090',
    },

    ...overrides,
})

// Un brouillon n'a presque aucun champ obligatoire.
export const makeDraft = (overrides = {}) => ({
    productId: new mongoose.Types.ObjectId(),
    status: 'Draft',
    identification: { upi: `DPP-TEST-BR-${next()}` },
    ...overrides,
})

export const TEST_PASSWORD = 'MotDePasse123!'

export const makeUser = async (overrides = {}) => ({
    firstName: 'Test',
    lastName: 'Utilisateur',
    email: `user-${next()}@test.ca`,
    passwordHash: await bcrypt.hash(TEST_PASSWORD, 12),
    role: 'CONSUMER',
    ...overrides,
})

export const makeEvent = (overrides = {}) => ({
    type: 'MESURE_SOH',
    date: '2026-11-15',
    description: 'Mesure de la capacité résiduelle sur banc de test.',
    stateOfHealth: 92,
    ...overrides,
})