// ═══════════════════════════════════════════════════════════════════════════
// Données de peuplement — passeports de batteries
//
// Trois passeports détaillés à la main (cas de référence), puis dix-sept
// construits par la fabrique `makePassport` à partir d'une configuration
// courte. Vingt au total, de quoi dépasser la pagination par défaut.
//
// `responsibleOperator` ne contient que le nom de l'opérateur.
// L'adresse postale n'y a pas sa place : l'annexe VI partie A demande
// ces éléments séparément.
// ═══════════════════════════════════════════════════════════════════════════

// ───────────────────────────────────────────────────────────────────────────
// Jeux de substances par chimie
// Les numéros CAS et CE sont réutilisés d'un jeu à l'autre, jamais inventés.
// ───────────────────────────────────────────────────────────────────────────

const NICKEL     = { name: 'Nickel',                        casNumber: '7440-02-0',  ceNumber: '231-111-4' };
const COBALT     = { name: 'Cobalt',                        casNumber: '7440-48-4',  ceNumber: '231-158-0' };
const MANGANESE  = { name: 'Manganèse',                     casNumber: '7439-96-5',  ceNumber: '231-105-1' };
const GRAPHITE   = { name: 'Graphite',                      casNumber: '7782-42-5',  ceNumber: '231-955-3' };
const LIPF6      = { name: 'Hexafluorophosphate de lithium', casNumber: '21324-40-3', ceNumber: '244-334-7' };
const CARB_ETH   = { name: `Carbonate d'éthylène`,          casNumber: '96-49-1',    ceNumber: '202-510-0' };
const CARB_DIM   = { name: 'Carbonate de diméthyle',        casNumber: '616-38-6',   ceNumber: '210-478-4' };
const CUIVRE     = { name: 'Cuivre',                        casNumber: '7440-50-8',  ceNumber: '231-159-6' };
const ALUMINIUM  = { name: 'Aluminium',                     casNumber: '7429-90-5',  ceNumber: '231-072-3' };
const LFP_CATH   = { name: 'Phosphate de fer lithié (LiFePO4)', casNumber: '15365-14-7', ceNumber: '476-700-9' };

const sub = (base, location, concentration) => ({ ...base, location, concentration, isSvhc: false });

// Cinq profils de chimie, un par famille de cellule présente dans la gamme.
//
// Les valeurs marquées [source] sont publiées. Les autres sont MODÉLISÉES :
// concentrations de substances, empreinte carbone, rendement aller-retour et
// nombre de cycles ne sont aujourd'hui déclarés par aucun constructeur —
// c'est exactement l'écart que le règlement (UE) 2023/1542 vient combler.

const CHEMISTRIES = {
    // Model Y Grande Autonomie Intégrale — cellules 21700 Panasonic
    'NCA 21700': {
        label: 'NCA',
        chemicals: [
            sub(NICKEL,    'Cathode (NCA)',                '26,8 % m/m'),
            sub(COBALT,    'Cathode (NCA)',                '2,4 % m/m'),
            sub(ALUMINIUM, 'Cathode (NCA) et boîtier',     '22,1 % m/m'),
            sub(GRAPHITE,  'Anode',                        '13,9 % m/m'),
            sub(LIPF6,     'Électrolyte',                  '1,7 % m/m'),
            sub(CARB_ETH,  'Électrolyte (solvant)',        '4,0 % m/m'),
            sub(CUIVRE,    'Collecteur de courant (anode)','8,6 % m/m'),
        ],
        criticalMaterials: ['Lithium', 'Cobalt', 'Nickel', 'Graphite naturel', 'Aluminium'],
        recoverable:       ['Nickel', 'Cobalt', 'Lithium', 'Cuivre', 'Aluminium', 'Acier'],
        carbonPerKwh: 0.079, kgPerKwh: 5.8, cycles: 1300, efficiency: 96, resistance: 78,
        tempMin: -30, tempMax: 60, recyclability: 69,
    },

    // Model S Plaid et Model S 90 — cellules 18650 Panasonic
    // tempMin/tempMax : [source] manuel Tesla Model S (-30 °C à 65 °C)
    'NCA 18650': {
        label: 'NCA',
        chemicals: [
            sub(NICKEL,    'Cathode (NCA)',                '25,9 % m/m'),
            sub(COBALT,    'Cathode (NCA)',                '3,2 % m/m'),
            sub(ALUMINIUM, 'Cathode (NCA) et boîtier',     '21,4 % m/m'),
            sub(GRAPHITE,  'Anode',                        '14,1 % m/m'),
            sub(LIPF6,     'Électrolyte',                  '1,8 % m/m'),
            sub(CARB_ETH,  'Électrolyte (solvant)',        '4,3 % m/m'),
            sub(CUIVRE,    'Collecteur de courant (anode)','8,9 % m/m'),
        ],
        criticalMaterials: ['Lithium', 'Cobalt', 'Nickel', 'Graphite naturel', 'Aluminium'],
        recoverable:       ['Nickel', 'Cobalt', 'Lithium', 'Cuivre', 'Aluminium', 'Acier'],
        carbonPerKwh: 0.082, kgPerKwh: 6.0, cycles: 1200, efficiency: 95, resistance: 85,
        tempMin: -30, tempMax: 65, recyclability: 67,
    },

    // Model Y Grande Autonomie Propulsion — cellules sachet, cellule-vers-pack
    'NMC': {
        label: 'NMC',
        chemicals: [
            sub(NICKEL,    'Cathode (NMC)',                '22,6 % m/m'),
            sub(MANGANESE, 'Cathode (NMC)',                '4,1 % m/m'),
            sub(COBALT,    'Cathode (NMC)',                '3,9 % m/m'),
            sub(GRAPHITE,  'Anode',                        '14,4 % m/m'),
            sub(LIPF6,     'Électrolyte',                  '1,6 % m/m'),
            sub(CARB_DIM,  'Électrolyte (solvant)',        '3,9 % m/m'),
            sub(CUIVRE,    'Collecteur de courant (anode)','8,9 % m/m'),
            sub(ALUMINIUM, 'Boîtier et collecteur',        '20,9 % m/m'),
        ],
        criticalMaterials: ['Lithium', 'Cobalt', 'Nickel', 'Graphite naturel', 'Manganèse'],
        recoverable:       ['Nickel', 'Cobalt', 'Lithium', 'Cuivre', 'Aluminium', 'Acier'],
        carbonPerKwh: 0.078, kgPerKwh: 5.9, cycles: 1500, efficiency: 95, resistance: 80,
        tempMin: -30, tempMax: 60, recyclability: 70,
    },

    // Model Y Propulsion, Model 3 Propulsion, Model 3 Autonomie Standard Plus
    // cellules prismatiques CATL — kgPerKwh : [source] 438 kg pour 55 kWh (BTF0)
    'LFP': {
        label: 'LFP',
        chemicals: [
            sub(LFP_CATH,  'Cathode',                      '31,0 % m/m'),
            sub(GRAPHITE,  'Anode',                        '15,5 % m/m'),
            sub(LIPF6,     'Électrolyte',                  '1,4 % m/m'),
            sub(CARB_DIM,  'Électrolyte (solvant)',        '3,8 % m/m'),
            sub(CUIVRE,    'Collecteur de courant (anode)','9,6 % m/m'),
            sub(ALUMINIUM, 'Boîtier et collecteur',        '19,3 % m/m'),
        ],
        criticalMaterials: ['Lithium', 'Graphite naturel', 'Phosphore'],
        recoverable:       ['Lithium', 'Cuivre', 'Aluminium', 'Acier'],
        carbonPerKwh: 0.065, kgPerKwh: 7.6, cycles: 3000, efficiency: 93, resistance: 110,
        tempMin: -20, tempMax: 55, recyclability: 60,
    },

    // Cybertruck Intégrale — cellules 4680 à électrode sèche, architecture 800 V
    'NMC 4680': {
        label: 'NMC riche en nickel (4680)',
        chemicals: [
            sub(NICKEL,    'Cathode (NMC)',                '27,4 % m/m'),
            sub(MANGANESE, 'Cathode (NMC)',                '1,6 % m/m'),
            sub(COBALT,    'Cathode (NMC)',                '1,5 % m/m'),
            sub(GRAPHITE,  'Anode',                        '15,2 % m/m'),
            sub(LIPF6,     'Électrolyte',                  '1,3 % m/m'),
            sub(CUIVRE,    'Collecteur de courant (anode)','8,2 % m/m'),
            sub(ALUMINIUM, 'Boîtier et collecteur',        '21,8 % m/m'),
        ],
        criticalMaterials: ['Lithium', 'Nickel', 'Graphite naturel', 'Cobalt', 'Manganèse'],
        recoverable:       ['Nickel', 'Lithium', 'Cobalt', 'Cuivre', 'Aluminium', 'Acier'],
        carbonPerKwh: 0.072, kgPerKwh: 5.5, cycles: 1600, efficiency: 96, resistance: 55,
        tempMin: -30, tempMax: 60, recyclability: 72,
    },
};

// ───────────────────────────────────────────────────────────────────────────
// Les huit types de pack
//
// Les unités d'un même type partagent chimie, capacité, tension et puissance :
// un passeport décrit l'UNITÉ, pas le catalogue.
// « productId » correspond au champ `reference` de productsData.
// ───────────────────────────────────────────────────────────────────────────

export const TYPES = {
    MY_LR_AWD:  { productId: 'TSLA-MY-LR-AWD-82',  slug: 'model-y-lr-awd',  chemistry: 'NCA 21700', capacity: 82,  voltage: 360, power: 250, cells: '4 416 cellules cylindriques 21700 en 96s46p, quatre modules' },
    MY_LR_RWD:  { productId: 'TSLA-MY-LR-RWD-82',  slug: 'model-y-lr-rwd',  chemistry: 'NMC',       capacity: 82,  voltage: 357, power: 250, cells: 'architecture cellule-vers-pack en 96s46p' },
    MY_RWD_LFP: { productId: 'TSLA-MY-RWD-60',     slug: 'model-y-rwd',     chemistry: 'LFP',       capacity: 60,  voltage: 340, power: 170, cells: '108 cellules prismatiques en 108s1p' },
    M3_RWD_LFP: { productId: 'TSLA-M3-RWD-60',     slug: 'model-3-rwd',     chemistry: 'LFP',       capacity: 60,  voltage: 340, power: 208, cells: '108 cellules prismatiques en 108s1p' },
    M3_SRP_LFP: { productId: 'TSLA-M3-SRP-55',     slug: 'model-3-srp',     chemistry: 'LFP',       capacity: 55,  voltage: 339, power: 175, cells: '106 cellules prismatiques en 106s1p, 163,3 Ah' },
    MS_PLAID:   { productId: 'TSLA-MS-PLAID-100',  slug: 'model-s-plaid',   chemistry: 'NCA 18650', capacity: 100, voltage: 407, power: 760, cells: '7 920 cellules cylindriques 18650 en 110s72p, cinq modules' },
    MS_90:      { productId: 'TSLA-MS-90-86',      slug: 'model-s-90',      chemistry: 'NCA 18650', capacity: 85.8,voltage: 346, power: 311, cells: '7 104 cellules cylindriques 18650 en 16 modules de 444 cellules' },
    CYBERTRUCK: { productId: 'TSLA-CT-AWD-123',    slug: 'cybertruck-awd',  chemistry: 'NMC 4680',  capacity: 123, voltage: 800, power: 440, cells: '1 344 cellules 4680 à électrode sèche en 192s7p, quatre sous-ensembles de 200 V' },
};

// ───────────────────────────────────────────────────────────────────────────
// Opérateur économique responsable
//
// Voltera Batteries inc. est un remanufactureur : il collecte des packs,
// les reconditionne et les remet sur le marché. C'est à ce titre qu'il porte
// la responsabilité du passeport, et non le constructeur du véhicule.
// ───────────────────────────────────────────────────────────────────────────

const OPERATOR = 'Voltera Batteries inc.';
const OPERATOR_ID = 'CA-NEQ-1179854321';
const CONFORMITY = 'Voltera Batteries inc. – Service conformité réglementaire';

const round = (n, d = 1) => Number(n.toFixed(d));

// ───────────────────────────────────────────────────────────────────────────
// Interventions
//
// `performedBy` contient une ADRESSE DE COURRIEL, pas un ObjectId.
// Le script de peuplement la résout vers l'utilisateur correspondant,
// comme il le fait pour `productId`.
//
// `actorRole` respecte ALLOWED_ROLES_BY_TYPE :
//   MAINTENANCE, REPARATION  → TECHNICIAN
//   MESURE_SOH               → TECHNICIAN ou RECYCLER
//   RECYCLAGE, SECONDE_VIE   → RECYCLER
// ───────────────────────────────────────────────────────────────────────────

export const eventActors = {
    TECH_A:   'technicien@dpp.ca',
    TECH_B:   'technicien2@dpp.ca',
    RECYCLER: 'recycleur@dpp.ca',
};

const ev = (type, date, performedBy, actorRole, description, extra = {}) => ({
    type,
    date: new Date(date),
    performedBy,
    actorRole,
    description,
    ...extra,
});

// Sept profils d'historique, assignés par rotation : de la batterie neuve
// quasi sans historique au pack repassé en seconde vie puis recyclé.
// Les décalages restent dans le passé pour toute mise en service 2019-2021.
const EVENT_PROFILES = [

    // 0 — pack récent, deux interventions
    (y, t) => [
        ev('MAINTENANCE', `${y + 1}-04-18`, t, 'TECHNICIAN',
            `Contrôle annuel : équilibrage des cellules, vérification de l'étanchéité du bac et mise à jour du logiciel de gestion.`),
        ev('MESURE_SOH', `${y + 2}-05-06`, t, 'TECHNICIAN',
            `Mesure de la capacité résiduelle sur banc de test à la sortie de la garantie initiale.`,
            { stateOfHealth: 97 }),
    ],

    // 1 — usage courant, cinq interventions, perte progressive
    (y, t) => [
        ev('MAINTENANCE', `${y + 1}-03-12`, t, 'TECHNICIAN',
            `Contrôle annuel : équilibrage des cellules et vérification du circuit de refroidissement.`),
        ev('MESURE_SOH', `${y + 2}-03-14`, t, 'TECHNICIAN',
            `Mesure de capacité après deux ans de service, cyclage majoritairement urbain.`,
            { stateOfHealth: 95 }),
        ev('MAINTENANCE', `${y + 3}-03-20`, t, 'TECHNICIAN',
            `Remplacement du liquide de refroidissement et contrôle du couple de serrage des barres omnibus.`),
        ev('MESURE_SOH', `${y + 4}-04-02`, t, 'TECHNICIAN',
            `Mesure de capacité : dérive conforme à la courbe de vieillissement attendue.`,
            { stateOfHealth: 91 }),
        ev('MESURE_SOH', `${y + 5}-06-11`, t, 'TECHNICIAN',
            `Mesure de capacité annuelle, recharge rapide fréquente relevée dans l'historique du BMS.`,
            { stateOfHealth: 88 }),
    ],

    // 2 — défaillance d'un module et réparation
    (y, t) => [
        ev('MESURE_SOH', `${y + 2}-02-25`, t, 'TECHNICIAN',
            `Mesure de capacité déclenchée par une alerte de déséquilibre de tension au niveau du module.`,
            { stateOfHealth: 89 }),
        ev('REPARATION', `${y + 2}-03-08`, t, 'TECHNICIAN',
            `Remplacement du module n° 7, dont les cellules présentaient un déséquilibre persistant, et du faisceau de gestion associé. Recalibrage complet du BMS.`,
            { documentUrl: 'https://docs.voltera.example/interventions/rapport-reparation-module.pdf' }),
        ev('MESURE_SOH', `${y + 2}-03-11`, t, 'TECHNICIAN',
            `Mesure de contrôle après remplacement du module : capacité rétablie.`,
            { stateOfHealth: 94 }),
        ev('MAINTENANCE', `${y + 4}-05-19`, t, 'TECHNICIAN',
            `Contrôle annuel : aucune anomalie, étanchéité conforme.`),
    ],

    // 3 — flotte commerciale, maintenance rapprochée
    (y, t) => [
        ev('MAINTENANCE', `${y + 1}-02-14`, t, 'TECHNICIAN',
            `Contrôle semestriel flotte : équilibrage, contrôle d'isolement haute tension et relevé des compteurs de cycles.`),
        ev('MAINTENANCE', `${y + 1}-08-22`, t, 'TECHNICIAN',
            `Contrôle semestriel flotte : nettoyage des échangeurs et contrôle du pressostat du circuit de refroidissement.`),
        ev('MESURE_SOH', `${y + 2}-09-03`, t, 'TECHNICIAN',
            `Mesure de capacité : usage intensif, 480 cycles complets relevés en vingt mois.`,
            { stateOfHealth: 90 }),
        ev('MAINTENANCE', `${y + 3}-02-27`, t, 'TECHNICIAN',
            `Contrôle semestriel flotte : remplacement du joint du couvercle, suintement constaté sans perte de liquide.`),
        ev('MESURE_SOH', `${y + 4}-07-16`, t, 'TECHNICIAN',
            `Mesure de capacité : perte accélérée attribuée au cyclage rapide répété.`,
            { stateOfHealth: 84 }),
    ],

    // 4 — incident de refroidissement, réparation lourde
    (y, t) => [
        ev('MAINTENANCE', `${y + 1}-05-30`, t, 'TECHNICIAN',
            `Contrôle annuel : trace d'humidité relevée sous le raccord de refroidissement, mise sous surveillance.`),
        ev('REPARATION', `${y + 2}-01-19`, t, 'TECHNICIAN',
            `Fuite confirmée sur le raccord de refroidissement arrière. Pack consigné, vidangé, raccord et joint remplacés, essai d'étanchéité à 1,5 bar pendant 30 minutes.`,
            { documentUrl: 'https://docs.voltera.example/interventions/rapport-fuite-refroidissement.pdf' }),
        ev('MESURE_SOH', `${y + 2}-01-24`, t, 'TECHNICIAN',
            `Mesure de contrôle après remise en service : aucune cellule affectée par la fuite.`,
            { stateOfHealth: 93 }),
        ev('MESURE_SOH', `${y + 4}-08-07`, t, 'TECHNICIAN',
            `Mesure de capacité annuelle.`,
            { stateOfHealth: 87 }),
    ],

    // 5 — mise à jour logicielle et diagnostic à distance
    (y, t) => [
        ev('MAINTENANCE', `${y + 1}-06-09`, t, 'TECHNICIAN',
            `Mise à jour du logiciel de gestion (v3.2 → v3.4) : nouvelle cartographie de charge rapide et seuils de température révisés.`),
        ev('MESURE_SOH', `${y + 2}-06-12`, t, 'TECHNICIAN',
            `Mesure de capacité après mise à jour, comparaison avec le relevé de référence.`,
            { stateOfHealth: 96 }),
        ev('MAINTENANCE', `${y + 3}-09-28`, t, 'TECHNICIAN',
            `Diagnostic à distance : trois cellules signalées en dérive de tension, surveillance renforcée sans intervention mécanique.`),
        ev('MESURE_SOH', `${y + 5}-05-21`, t, 'TECHNICIAN',
            `Mesure de capacité : dérive des trois cellules stabilisée.`,
            { stateOfHealth: 89 }),
    ],

    // 6 — fin de vie : descente sous le seuil de 70 %
    (y, t) => [
        ev('MAINTENANCE', `${y + 1}-04-05`, t, 'TECHNICIAN',
            `Contrôle annuel : équilibrage des cellules et contrôle d'étanchéité.`),
        ev('MESURE_SOH', `${y + 2}-04-11`, t, 'TECHNICIAN',
            `Mesure de capacité : premier signe de perte supérieure à la courbe attendue.`,
            { stateOfHealth: 86 }),
        ev('MESURE_SOH', `${y + 4}-04-23`, t, 'TECHNICIAN',
            `Mesure de capacité : perte confirmée, information du propriétaire sur l'approche du seuil de fin de vie.`,
            { stateOfHealth: 76 }),
        ev('MESURE_SOH', `${y + 5}-07-02`, eventActors.RECYCLER, 'RECYCLER',
            `Mesure de capacité en centre de traitement : sous le seuil de 70 %, le pack n'est plus apte à l'usage automobile.`,
            { stateOfHealth: 68 }),
    ],
];

// Fin de vie : seconde vie en stockage stationnaire, ou recyclage direct.
const secondLife = (y) => ev('SECONDE_VIE', `${y + 5}-08-14`, eventActors.RECYCLER, 'RECYCLER',
    `Requalification pour le stockage stationnaire : modules testés un à un, 14 modules sur 16 retenus, tri en deux classes de SOH. Réassemblage en armoire 48 V pour une installation de lissage de pointe.`,
    { documentUrl: 'https://docs.voltera.example/seconde-vie/rapport-requalification.pdf' });

const recycling = (y) => ev('RECYCLAGE', `${y + 5}-09-19`, eventActors.RECYCLER, 'RECYCLER',
    `Décharge complète, démontage jusqu'au module, broyage et orientation vers la filière hydrométallurgique. Passeport archivé.`,
    { documentUrl: 'https://docs.voltera.example/recyclage/bordereau-traitement.pdf' });

const makeEvents = (index, status, inServiceYear) => {
    const tech = index % 2 === 0 ? eventActors.TECH_A : eventActors.TECH_B;

    // Brouillon : pas encore mis sur le marché, donc aucun historique.
    if (status === 'Draft') return [];

    if (status === 'Archived') {
        const base = EVENT_PROFILES[6](inServiceYear, tech);
        // Un pack sur trois passe en seconde vie avant d'être recyclé ;
        // les autres partent directement en filière.
        return index % 3 === 0
            ? [...base, secondLife(inServiceYear), recycling(inServiceYear)]
            : [...base, recycling(inServiceYear)];
    }

    return EVENT_PROFILES[index % 6](inServiceYear, tech);
};

// ───────────────────────────────────────────────────────────────────────────
// Fabrique
// ───────────────────────────────────────────────────────────────────────────

const makePassport = ({ type, upi, gtin, status, recycledContent }, index = 0) => {
    const { productId, slug, chemistry, capacity, voltage, power, cells } = type;
    const c = CHEMISTRIES[chemistry];
    const inServiceYear = 2019 + (index % 3);   // mises en service échelonnées, toutes les interventions restent passées

    return {
        productId,
        version: 1,
        status,

        identification: {
            upi,
            gtin,
            operatorId: OPERATOR_ID,
            responsibleOperator: OPERATOR,
            digitalInstructions: `https://docs.voltera.example/${slug}/manuel-v1.pdf`,
            otherOperators: [
                'Électrocell Bécancour inc. (fabrication des cellules)',
                'ReCycle Batteries Nord inc. (recyclage fin de vie)',
            ],
        },

        traceability: {
            taric: '8507600000',
            installationId: 'SITE-MTL-ASSEMBLAGE-02',
            importerId: 'IMP-DE-0042',
            eoriNumber: 'DE7412589630001',
        },

        compliance: {
            responsibleOperator: CONFORMITY,
            euDeclarationDocument: `https://docs.voltera.example/${slug}/declaration-ue-conformite.pdf`,
            technicalDocs: [
                `https://docs.voltera.example/${slug}/dossier-technique.pdf`,
                `https://docs.voltera.example/${slug}/fiche-securite.pdf`,
            ],
            certificates: [
                {
                    name: 'UN 38.3 – Essais de transport des batteries lithium',
                    issuedBy: 'Laboratoire QuébecCert Essais inc.',
                    expiryDate: new Date('2029-06-30'),
                    documentUrl: `https://docs.voltera.example/${slug}/cert-un383.pdf`,
                },
                {
                    name: 'UN R100 – Sécurité électrique du système de stockage (REESS)',
                    issuedBy: 'EuroHomologation GmbH',
                    expiryDate: new Date('2030-06-30'),
                    documentUrl: `https://docs.voltera.example/${slug}/cert-r100.pdf`,
                },
            ],
        },

        lifeCycle: {
            durability: `Durée de vie prévue : ${c.cycles} cycles complets avant d'atteindre 70 % de SOH`,
            reliability: 'Perte de capacité garantie inférieure à 30 % sur 8 ans ou 160 000 km',
            reusability: 'Seconde vie possible en stockage stationnaire si SOH ≥ 70 %',
            upgradability: { possible: true, note: 'Mise à jour du logiciel BMS à distance' },
            repairability: true,
            maintenance: `Diagnostic BMS annuel, contrôle de l'étanchéité et du circuit de refroidissement tous les 2 ans`,
            refurbishment: 'Remplacement des modules défaillants par un centre agréé ; recalibrage du BMS',
            remanufacturing: `Réassemblage possible avec au moins 80 % de modules d'origine testés`,
            recyclability: { percentage: c.recyclability, materials: c.recoverable },
            materialRecovery: c.recoverable,
        },

        environment: {
            carbonFootprint: { value: round(capacity * c.carbonPerKwh), unit: 'tCO2e' },
            environmentalFootprint: 'Empreinte dominée par la production des matériaux de cathode et la fabrication des cellules',
            materialFootprint: { recycledContent },
            energyConsumption: { value: Math.round(capacity * 50), unit: 'kWh' },
            waterConsumption: { value: Math.round(capacity * 225), unit: 'L' },
            criticalMaterials: c.criticalMaterials,
            wasteProduction: `Rebuts d'électrodes (≈ 5 % de la masse produite), solvants récupérés en circuit fermé`,
            airWaterSoilEmissions: 'Émissions de COV captées et traitées ; aucun rejet direct d’électrolyte',
            microplastics: 'Non applicable',
            lightweightDesign: 'Boîtier en aluminium extrudé',
        },

        substance: {
            chemicals: c.chemicals,
            safeUseInfo: `Ne pas ouvrir, percer ni écraser. Plage de fonctionnement : ${c.tempMin} °C à ${c.tempMax} °C. En cas d'emballement thermique : évacuer, refroidir à grande eau, ne pas inhaler les fumées. Manipulation réservée au personnel habilité haute tension.`,
        },

        documentation: {
            spareParts: ['Carte BMS maître', 'Fusible pyrotechnique', `Joint d'étanchéité du couvercle`],
            consumables: ['Liquide de refroidissement glycol 50/50', 'Pâte thermique'],
            partsCompatibility: `Modules compatibles avec la gamme ${c.label} (BMS v3.2 minimum)`,
            maintenance: `https://docs.voltera.example/${slug}/guide-maintenance.pdf`,
            repair: `https://docs.voltera.example/${slug}/guide-reparation.pdf`,
            disassembly: 'Consigner la batterie (tension < 60 V), retirer le couvercle, déconnecter les barres omnibus, extraire les modules un par un',
            reuse: 'Tester chaque module (capacité, résistance interne) avant réemploi ; tri en 3 classes de SOH',
            recycling: 'Décharge complète, démontage jusqu’au module, broyage puis hydrométallurgie ; à confier à un recycleur agréé',
        },

        performance: {
            functionalDescription: `Batterie de traction ${c.label} – ${capacity} kWh, ${voltage} V nominal. ${cells}.`,
            nominalCapacity:  { value: capacity, unit: 'kWh' },
            nominalVoltage:   { value: voltage,  unit: 'V' },
            power:            { value: power,    unit: 'kW' },
            expectedLifetimeCycles: c.cycles,
            endOfLifeThreshold: { value: 70, unit: '%' },
            temperatureRange:   { min: c.tempMin, max: c.tempMax, unit: '°C' },
            roundTripEfficiency: { value: c.efficiency, unit: '%' },
            internalResistance:  { value: c.resistance, unit: 'mΩ' },
            cRate: '1C en charge, 2C en décharge',
            weight: { value: Math.round(capacity * c.kgPerKwh), unit: 'kg' },
            volume: { value: round(capacity * 0.0046, 2), unit: 'm³' },
        },

        lifecycleEvents: makeEvents(index, status, inServiceYear),
    };
};

// ───────────────────────────────────────────────────────────────────────────
// Les dix-sept configurations
// ───────────────────────────────────────────────────────────────────────────
// Les trente-sept unités produites par la fabrique
// (les trois premières du fichier sont écrites à la main plus bas)
// ───────────────────────────────────────────────────────────────────────────

const configs = [
    { type: TYPES.M3_SRP_LFP, upi: 'DPP-CA-VLT-2026-000004', gtin: '07541234000044', status: 'Active',   recycledContent: 12 },
    { type: TYPES.MS_PLAID,   upi: 'DPP-CA-VLT-2026-000005', gtin: '07541234000051', status: 'Active',   recycledContent: 19 },
    { type: TYPES.MS_90,      upi: 'DPP-CA-VLT-2026-000006', gtin: '07541234000068', status: 'Active',   recycledContent: 11 },
    { type: TYPES.CYBERTRUCK, upi: 'DPP-CA-VLT-2026-000007', gtin: '07541234000075', status: 'Active',   recycledContent: 18 },
    { type: TYPES.MY_LR_AWD,  upi: 'DPP-CA-VLT-2026-000008', gtin: '07541234000082', status: 'Active',   recycledContent: 10 },
    { type: TYPES.MY_LR_RWD,  upi: 'DPP-CA-VLT-2026-000009', gtin: '07541234000099', status: 'Draft',    recycledContent: 17 },
    { type: TYPES.MY_RWD_LFP, upi: 'DPP-CA-VLT-2026-000010', gtin: '07541234000105', status: 'Active',   recycledContent: 9  },
    { type: TYPES.M3_RWD_LFP, upi: 'DPP-CA-VLT-2026-000011', gtin: '07541234000112', status: 'Active',   recycledContent: 16 },
    { type: TYPES.M3_SRP_LFP, upi: 'DPP-CA-VLT-2026-000012', gtin: '07541234000129', status: 'Archived', recycledContent: 8  },
    { type: TYPES.MS_PLAID,   upi: 'DPP-CA-VLT-2026-000013', gtin: '07541234000136', status: 'Active',   recycledContent: 15 },
    { type: TYPES.MS_90,      upi: 'DPP-CA-VLT-2026-000014', gtin: '07541234000143', status: 'Active',   recycledContent: 7  },
    { type: TYPES.CYBERTRUCK, upi: 'DPP-CA-VLT-2026-000015', gtin: '07541234000150', status: 'Active',   recycledContent: 14 },
    { type: TYPES.MY_LR_AWD,  upi: 'DPP-CA-VLT-2026-000016', gtin: '07541234000167', status: 'Active',   recycledContent: 6  },
    { type: TYPES.MY_LR_RWD,  upi: 'DPP-CA-VLT-2026-000017', gtin: '07541234000174', status: 'Active',   recycledContent: 13 },
    { type: TYPES.MY_RWD_LFP, upi: 'DPP-CA-VLT-2026-000018', gtin: '07541234000181', status: 'Draft',    recycledContent: 20 },
    { type: TYPES.M3_RWD_LFP, upi: 'DPP-CA-VLT-2026-000019', gtin: '07541234000198', status: 'Active',   recycledContent: 12 },
    { type: TYPES.M3_SRP_LFP, upi: 'DPP-CA-VLT-2026-000020', gtin: '07541234000204', status: 'Archived', recycledContent: 19 },
    { type: TYPES.MS_PLAID,   upi: 'DPP-CA-VLT-2026-000021', gtin: '07541234000211', status: 'Active',   recycledContent: 11 },
    { type: TYPES.MS_90,      upi: 'DPP-CA-VLT-2026-000022', gtin: '07541234000228', status: 'Active',   recycledContent: 18 },
    { type: TYPES.CYBERTRUCK, upi: 'DPP-CA-VLT-2026-000023', gtin: '07541234000235', status: 'Active',   recycledContent: 10 },
    { type: TYPES.MY_LR_AWD,  upi: 'DPP-CA-VLT-2026-000024', gtin: '07541234000242', status: 'Active',   recycledContent: 17 },
    { type: TYPES.MY_LR_RWD,  upi: 'DPP-CA-VLT-2026-000025', gtin: '07541234000259', status: 'Active',   recycledContent: 9  },
    { type: TYPES.MY_RWD_LFP, upi: 'DPP-CA-VLT-2026-000026', gtin: '07541234000266', status: 'Draft',    recycledContent: 16 },
    { type: TYPES.M3_RWD_LFP, upi: 'DPP-CA-VLT-2026-000027', gtin: '07541234000273', status: 'Active',   recycledContent: 8  },
    { type: TYPES.M3_SRP_LFP, upi: 'DPP-CA-VLT-2026-000028', gtin: '07541234000280', status: 'Archived', recycledContent: 15 },
    { type: TYPES.MS_PLAID,   upi: 'DPP-CA-VLT-2026-000029', gtin: '07541234000297', status: 'Active',   recycledContent: 7  },
    { type: TYPES.MS_90,      upi: 'DPP-CA-VLT-2026-000030', gtin: '07541234000303', status: 'Active',   recycledContent: 14 },
    { type: TYPES.CYBERTRUCK, upi: 'DPP-CA-VLT-2026-000031', gtin: '07541234000310', status: 'Active',   recycledContent: 6  },
    { type: TYPES.MY_LR_AWD,  upi: 'DPP-CA-VLT-2026-000032', gtin: '07541234000327', status: 'Active',   recycledContent: 13 },
    { type: TYPES.MY_LR_RWD,  upi: 'DPP-CA-VLT-2026-000033', gtin: '07541234000334', status: 'Active',   recycledContent: 20 },
    { type: TYPES.MY_RWD_LFP, upi: 'DPP-CA-VLT-2026-000034', gtin: '07541234000341', status: 'Draft',    recycledContent: 12 },
    { type: TYPES.M3_RWD_LFP, upi: 'DPP-CA-VLT-2026-000035', gtin: '07541234000358', status: 'Active',   recycledContent: 19 },
    { type: TYPES.MY_RWD_LFP, upi: 'DPP-CA-VLT-2026-000036', gtin: '07541234000365', status: 'Archived', recycledContent: 11 },
    { type: TYPES.M3_SRP_LFP, upi: 'DPP-CA-VLT-2026-000037', gtin: '07541234000372', status: 'Active',   recycledContent: 18 },
    { type: TYPES.MS_PLAID,   upi: 'DPP-CA-VLT-2026-000038', gtin: '07541234000389', status: 'Active',   recycledContent: 10 },
    { type: TYPES.MS_90,      upi: 'DPP-CA-VLT-2026-000039', gtin: '07541234000396', status: 'Draft',    recycledContent: 17 },
    { type: TYPES.CYBERTRUCK, upi: 'DPP-CA-VLT-2026-000040', gtin: '07541234000402', status: 'Archived', recycledContent: 9  },
];

// ═══════════════════════════════════════════════════════════════════════════

export const passportsData = [

    // ═══════════════════════════════════════════════════════════════════════
    // 1. Model Y Grande Autonomie Intégrale – NCA 21700 – 82 kWh – COMPLET et ACTIF
    // ═══════════════════════════════════════════════════════════════════════
    {
        productId: 'TSLA-MY-LR-AWD-82',
        version: 1,
        status: 'Active',

        identification: {
            upi: 'DPP-CA-VLT-2026-000001',
            gtin: '07541234000013',                       // GTIN-14, clé de contrôle valide
            operatorId: 'CA-NEQ-1179854321',
            responsibleOperator: 'Voltera Batteries inc.',
            digitalInstructions: 'https://docs.voltera.example/model-y-lr-awd/manuel-v1.pdf',
            otherOperators: [
                'Électrocell Bécancour inc. (fabrication des cellules)',
                'TransLog Atlantique (transport)',
                'ReCycle Batteries Nord inc. (recyclage fin de vie)',
            ],
        },

        traceability: {
            taric: '8507600000',                          // 8507 60 = accumulateurs lithium-ion
            installationId: 'SITE-MTL-ASSEMBLAGE-02',
            importerId: 'IMP-DE-0042',
            eoriNumber: 'DE7412589630001',
        },

        compliance: {
            responsibleOperator: 'Voltera Batteries inc. – Service conformité réglementaire',
            euDeclarationDocument: 'https://docs.voltera.example/model-y-lr-awd/declaration-ue-conformite.pdf',
            technicalDocs: [
                'https://docs.voltera.example/model-y-lr-awd/dossier-technique.pdf',
                'https://docs.voltera.example/model-y-lr-awd/fiche-securite.pdf',
                'https://docs.voltera.example/model-y-lr-awd/rapport-essais-abus.pdf',
            ],
            certificates: [
                {
                    name: 'UN 38.3 – Essais de transport des batteries lithium',
                    issuedBy: 'Laboratoire QuébecCert Essais inc.',
                    expiryDate: new Date('2029-03-31'),
                    documentUrl: 'https://docs.voltera.example/model-y-lr-awd/cert-un383.pdf',
                },
                {
                    name: 'UN R100 – Sécurité électrique du système de stockage (REESS)',
                    issuedBy: 'EuroHomologation GmbH',
                    expiryDate: new Date('2030-06-30'),
                    documentUrl: 'https://docs.voltera.example/model-y-lr-awd/cert-r100.pdf',
                },
                {
                    name: `IEC 62660-2 – Essais de fiabilité et d'abus des cellules`,
                    issuedBy: 'Laboratoire QuébecCert Essais inc.',
                    expiryDate: new Date('2029-09-15'),
                    documentUrl: 'https://docs.voltera.example/model-y-lr-awd/cert-iec62660.pdf',
                },
            ],
        },

        lifeCycle: {
            durability: `Durée de vie prévue : 8 ans ou 1 500 cycles complets avant d'atteindre 70 % de SOH`,
            reliability: 'Perte de capacité garantie inférieure à 30 % sur 8 ans ou 160 000 km',
            reusability: 'Seconde vie possible en stockage stationnaire si SOH ≥ 70 %',
            upgradability: {
                possible: true,
                note: 'Mise à jour du logiciel BMS à distance ; remplacement des modules par des modules de génération supérieure compatible',
            },
            repairability: true,
            maintenance: `Diagnostic BMS annuel, contrôle de l'étanchéité et du circuit de refroidissement tous les 2 ans`,
            refurbishment: 'Remplacement des modules défaillants par un centre agréé ; recalibrage du BMS',
            remanufacturing: `Réassemblage possible avec au moins 80 % de modules d'origine testés`,
            recyclability: {
                percentage: 70,
                materials: ['Nickel', 'Cobalt', 'Lithium', 'Cuivre', 'Aluminium', 'Manganèse'],
            },
            materialRecovery: ['Nickel', 'Cobalt', 'Lithium', 'Cuivre', 'Aluminium', 'Acier'],
        },

        environment: {
            carbonFootprint: { value: 6.4, unit: 'tCO2e' },   // ≈ 78 kg CO2e / kWh
            environmentalFootprint: 'Empreinte dominée par la production des matériaux de cathode (≈ 40 %) et la fabrication des cellules (≈ 30 %)',
            materialFootprint: { recycledContent: 12 },
            energyConsumption: { value: 4100, unit: 'kWh' },  // énergie de fabrication
            waterConsumption: { value: 18500, unit: 'L' },
            criticalMaterials: ['Lithium', 'Cobalt', 'Nickel', 'Graphite naturel', 'Manganèse'],
            wasteProduction: `Rebuts d'électrodes (≈ 5 % de la masse produite), solvants NMP récupérés et recyclés en circuit fermé`,
            airWaterSoilEmissions: `Émissions de COV (solvants) captées et traitées ; aucun rejet direct d'électrolyte`,
            microplastics: 'Non applicable',
            lightweightDesign: 'Boîtier en aluminium extrudé ; intégration cellule-pack réduisant la masse de 8 %',
        },

        substance: {
            chemicals: [
                { name: 'Nickel', casNumber: '7440-02-0', ceNumber: '231-111-4', location: 'Cathode (NCA)', concentration: '26,8 % m/m', isSvhc: false },
                { name: 'Cobalt', casNumber: '7440-48-4', ceNumber: '231-158-0', location: 'Cathode (NCA)', concentration: '2,4 % m/m', isSvhc: false },
                { name: 'Graphite', casNumber: '7782-42-5', ceNumber: '231-955-3', location: 'Anode', concentration: '14,2 % m/m', isSvhc: false },
                { name: 'Hexafluorophosphate de lithium', casNumber: '21324-40-3', ceNumber: '244-334-7', location: 'Électrolyte', concentration: '1,6 % m/m', isSvhc: false },
                { name: `Carbonate d'éthylène`, casNumber: '96-49-1', ceNumber: '202-510-0', location: 'Électrolyte (solvant)', concentration: '4,2 % m/m', isSvhc: false },
                { name: 'Cuivre', casNumber: '7440-50-8', ceNumber: '231-159-6', location: 'Collecteur de courant (anode)', concentration: '8,8 % m/m', isSvhc: false },
                { name: 'Aluminium', casNumber: '7429-90-5', ceNumber: '231-072-3', location: 'Cathode (NCA) et boîtier', concentration: '22,1 % m/m', isSvhc: false },
            ],
            safeUseInfo: `Ne pas ouvrir, percer ni écraser. Ne pas exposer à plus de 60 °C. En cas d'emballement thermique : évacuer, refroidir à grande eau, ne pas inhaler les fumées (fluorure d'hydrogène possible). Manipulation réservée au personnel habilité haute tension.`,
        },

        documentation: {
            spareParts: ['Module 12S (réf. VLT-M12S-82)', 'Carte BMS maître (réf. VLT-BMS-M3)', 'Fusible pyrotechnique 400 A', `Joint d'étanchéité du couvercle`],
            consumables: ['Liquide de refroidissement glycol 50/50', 'Pâte thermique'],
            partsCompatibility: 'Modules compatibles avec les packs 21700 Grande Autonomie reconditionnés par Voltera (BMS v3.2 minimum)',
            maintenance: 'https://docs.voltera.example/model-y-lr-awd/guide-maintenance.pdf',
            repair: 'https://docs.voltera.example/model-y-lr-awd/guide-reparation.pdf',
            disassembly: 'Consigner la batterie (tension < 60 V), retirer le couvercle (32 vis), déconnecter les barres omnibus, extraire les modules un par un',
            reuse: 'Tester chaque module (capacité, résistance interne) avant réemploi ; tri en 3 classes de SOH',
            recycling: `Décharge complète, démontage jusqu'au module, broyage puis hydrométallurgie pour récupérer Ni, Co, Li ; à confier à un recycleur agréé`,
        },

        performance: {
            functionalDescription: 'Batterie de traction NCA – 4 416 cellules cylindriques 21700 en 96s46p, SOH 100 % à la mise en service',
            nominalCapacity:  { value: 82,  unit: 'kWh' },
            nominalVoltage:   { value: 360, unit: 'V' },
            power:            { value: 250, unit: 'kW' },
            expectedLifetimeCycles: 1500,
            endOfLifeThreshold: { value: 70, unit: '%' },
            temperatureRange:   { min: -30, max: 60, unit: '°C' },
            roundTripEfficiency: { value: 95, unit: '%' },
            internalResistance:  { value: 85, unit: 'mΩ' },
            cRate: '1C en charge, 2C en décharge',
            weight: { value: 478,  unit: 'kg' },
            volume: { value: 0.38, unit: 'm³' },
        },

        // Journal en ajout seul, du plus ancien au plus récent.
        lifecycleEvents: [
            ev('MESURE_SOH', '2025-03-10', eventActors.TECH_B, 'TECHNICIAN',
                `Première mesure de contrôle après la période de garantie initiale.`,
                { stateOfHealth: 94 }),
            ev('MAINTENANCE', '2026-03-12', eventActors.TECH_B, 'TECHNICIAN',
                `Contrôle annuel : équilibrage des cellules, vérification de l'étanchéité du bac et mise à jour du système de gestion.`),
            ev('MESURE_SOH', '2026-10-28', eventActors.TECH_A, 'TECHNICIAN',
                `Mesure de la capacité résiduelle sur banc de test. Capacité initiale 82 kWh, capacité mesurée 70,5 kWh.`,
                { stateOfHealth: 86, documentUrl: 'https://docs.voltera.example/model-y-lr-awd/rapport-soh-2026.pdf' }),
            ev('REPARATION', '2026-11-01', eventActors.TECH_A, 'TECHNICIAN',
                `Remplacement du module 7, dont les cellules présentaient un déséquilibre persistant, et du faisceau du système de gestion associé.`,
                { documentUrl: 'https://docs.voltera.example/model-y-lr-awd/rapport-reparation-m7.pdf' }),
        ],
    },

    // ═══════════════════════════════════════════════════════════════════════
    // 2. LFP – 60 kWh – autre chimie, SANS cobalt ni nickel
    // ═══════════════════════════════════════════════════════════════════════
    {
        productId: 'TSLA-M3-RWD-60',
        version: 1,
        status: 'Active',

        identification: {
            upi: 'DPP-CA-VLT-2026-000002',
            gtin: '07541234000020',
            operatorId: 'CA-NEQ-1179854321',
            responsibleOperator: 'Voltera Batteries inc.',
            digitalInstructions: 'https://docs.voltera.example/model-3-rwd/manuel-v1.pdf',
            otherOperators: ['Électrocell Bécancour inc. (fabrication des cellules)', 'ReCycle Batteries Nord inc. (recyclage fin de vie)'],
        },

        traceability: {
            taric: '8507600000',
            installationId: 'SITE-MTL-ASSEMBLAGE-01',
            importerId: 'IMP-FR-0117',
            eoriNumber: 'FR85236974100025',
        },

        compliance: {
            responsibleOperator: 'Voltera Batteries inc. – Service conformité réglementaire',
            euDeclarationDocument: 'https://docs.voltera.example/model-3-rwd/declaration-ue-conformite.pdf',
            technicalDocs: [
                'https://docs.voltera.example/model-3-rwd/dossier-technique.pdf',
                'https://docs.voltera.example/model-3-rwd/fiche-securite.pdf',
            ],
            certificates: [
                {
                    name: 'UN 38.3 – Essais de transport des batteries lithium',
                    issuedBy: 'Laboratoire QuébecCert Essais inc.',
                    expiryDate: new Date('2029-11-30'),
                    documentUrl: 'https://docs.voltera.example/model-3-rwd/cert-un383.pdf',
                },
                {
                    name: 'UN R100 – Sécurité électrique du système de stockage (REESS)',
                    issuedBy: 'EuroHomologation GmbH',
                    expiryDate: new Date('2030-12-31'),
                    documentUrl: 'https://docs.voltera.example/model-3-rwd/cert-r100.pdf',
                },
            ],
        },

        lifeCycle: {
            durability: `Durée de vie prévue : 10 ans ou 3 000 cycles complets avant d'atteindre 70 % de SOH`,
            reliability: 'Perte de capacité garantie inférieure à 30 % sur 10 ans ou 200 000 km',
            reusability: 'Très bonne aptitude à la seconde vie (stockage solaire résidentiel)',
            upgradability: { possible: false, note: 'Architecture cell-to-pack : modules non remplaçables individuellement' },
            repairability: false,
            maintenance: 'Diagnostic BMS annuel',
            refurbishment: 'Limité au remplacement du BMS et des connecteurs',
            remanufacturing: 'Non prévu (cell-to-pack collé)',
            recyclability: { percentage: 60, materials: ['Lithium', 'Cuivre', 'Aluminium', 'Fer', 'Phosphate'] },
            materialRecovery: ['Lithium', 'Cuivre', 'Aluminium', 'Acier'],
        },

        environment: {
            carbonFootprint: { value: 3.9, unit: 'tCO2e' },   // ≈ 65 kg CO2e / kWh
            environmentalFootprint: `Empreinte réduite par l'absence de nickel et de cobalt ; densité énergétique plus faible`,
            materialFootprint: { recycledContent: 8 },
            energyConsumption: { value: 3300, unit: 'kWh' },
            waterConsumption: { value: 14000, unit: 'L' },
            criticalMaterials: ['Lithium', 'Graphite naturel', 'Phosphore'],
            wasteProduction: `Rebuts d'électrodes (≈ 4 % de la masse produite)`,
            airWaterSoilEmissions: 'Émissions de COV captées et traitées',
            microplastics: 'Non applicable',
            lightweightDesign: 'Architecture cell-to-pack sans modules intermédiaires',
        },

        substance: {
            chemicals: [
                { name: 'Phosphate de fer lithié (LiFePO4)', casNumber: '15365-14-7', ceNumber: '476-700-9', location: 'Cathode', concentration: '31,0 % m/m', isSvhc: false },
                { name: 'Graphite', casNumber: '7782-42-5', ceNumber: '231-955-3', location: 'Anode', concentration: '15,5 % m/m', isSvhc: false },
                { name: 'Hexafluorophosphate de lithium', casNumber: '21324-40-3', ceNumber: '244-334-7', location: 'Électrolyte', concentration: '1,4 % m/m', isSvhc: false },
                { name: 'Carbonate de diméthyle', casNumber: '616-38-6', ceNumber: '210-478-4', location: 'Électrolyte (solvant)', concentration: '3,8 % m/m', isSvhc: false },
                { name: 'Cuivre', casNumber: '7440-50-8', ceNumber: '231-159-6', location: 'Collecteur de courant (anode)', concentration: '9,6 % m/m', isSvhc: false },
                { name: 'Aluminium', casNumber: '7429-90-5', ceNumber: '231-072-3', location: 'Boîtier et collecteur (cathode)', concentration: '19,3 % m/m', isSvhc: false },
            ],
            safeUseInfo: 'Ne pas ouvrir, percer ni écraser. Plage de fonctionnement : -20 °C à 55 °C. Manipulation réservée au personnel habilité haute tension.',
        },

        documentation: {
            spareParts: ['Carte BMS (réf. VLT-BMS-L2)', 'Fusible pyrotechnique 350 A', 'Connecteur haute tension'],
            consumables: ['Liquide de refroidissement glycol 50/50'],
            partsCompatibility: 'BMS compatible avec la gamme VLT-LFP (v2.0 minimum)',
            maintenance: 'https://docs.voltera.example/model-3-rwd/guide-maintenance.pdf',
            repair: 'https://docs.voltera.example/model-3-rwd/guide-reparation.pdf',
            disassembly: 'Consigner la batterie, retirer le couvercle, extraire les cellules prismatiques collées — découpe en centre agréé uniquement',
            reuse: 'Réemploi du pack complet en stockage stationnaire après test de capacité',
            recycling: 'Démontage, broyage, puis hydrométallurgie pour récupérer le lithium ; cuivre et aluminium séparés mécaniquement',
        },

        performance: {
            functionalDescription: 'Batterie de traction LFP – 108 cellules prismatiques CATL en 108s1p, SOH 100 % à la mise en service',
            nominalCapacity:  { value: 60,  unit: 'kWh' },
            nominalVoltage:   { value: 340, unit: 'V' },
            power:            { value: 208, unit: 'kW' },
            expectedLifetimeCycles: 3000,
            endOfLifeThreshold: { value: 70, unit: '%' },
            temperatureRange:   { min: -20, max: 55, unit: '°C' },
            roundTripEfficiency: { value: 93, unit: '%' },
            internalResistance:  { value: 110, unit: 'mΩ' },
            cRate: '0,5C en charge, 1,5C en décharge',
            weight: { value: 430,  unit: 'kg' },
            volume: { value: 0.36, unit: 'm³' },
        },

        lifecycleEvents: [
            ev('MAINTENANCE', '2025-09-08', eventActors.TECH_A, 'TECHNICIAN',
                `Diagnostic BMS annuel : aucun défaut relevé, firmware mis à jour en v2.4.`),
            ev('MESURE_SOH', '2026-06-17', eventActors.TECH_A, 'TECHNICIAN',
                `Mesure de la capacité résiduelle sur banc de test.`,
                { stateOfHealth: 97 }),
        ],
    },

    // ═══════════════════════════════════════════════════════════════════════
    // 3. Model Y Grande Autonomie Propulsion – NMC – BROUILLON (Draft), incomplet, avec une SVHC
    // ═══════════════════════════════════════════════════════════════════════
    {
        productId: 'TSLA-MY-LR-RWD-82',
        version: 1,
        status: 'Draft',

        identification: {
            upi: 'DPP-CA-VLT-2026-000003',
            gtin: '07541234000037',
            operatorId: 'CA-NEQ-1179854321',
            responsibleOperator: 'Voltera Batteries inc.',
            // champs optionnels volontairement absents (brouillon)
        },

        traceability: {
            taric: '8507600000',
            // installationId, importerId et eoriNumber volontairement absents (brouillon)
        },

        compliance: {
            responsibleOperator: 'Voltera Batteries inc. – Service conformité réglementaire',
            euDeclarationDocument: 'https://docs.voltera.example/model-y-lr-rwd/declaration-ue-brouillon.pdf',
            technicalDocs: ['https://docs.voltera.example/model-y-lr-rwd/dossier-technique-brouillon.pdf'],
            certificates: [
                {
                    name: 'UN 38.3 – Essais de transport des batteries lithium',
                    issuedBy: 'Laboratoire QuébecCert Essais inc.',
                    expiryDate: new Date('2027-01-31'),     // expire bientôt → utile pour tester une alerte
                },
            ],
        },

        lifeCycle: {
            durability: `En cours d'évaluation`,
            recyclability: { percentage: 65, materials: ['Nickel', 'Cobalt', 'Lithium', 'Cuivre'] },
        },

        environment: {
            carbonFootprint: { value: 5.9, unit: 'tCO2e' },
            criticalMaterials: ['Lithium', 'Cobalt', 'Nickel', 'Graphite naturel', 'Manganèse'],
        },

        substance: {
            chemicals: [
                { name: 'Nickel', casNumber: '7440-02-0', ceNumber: '231-111-4', location: 'Cathode (NMC)', concentration: '≈ 22 % m/m (ratio Ni:Mn:Co non déclaré)', isSvhc: false },
                { name: 'Cobalt', casNumber: '7440-48-4', ceNumber: '231-158-0', location: 'Cathode (NMC)', concentration: '≈ 5 % m/m (ratio Ni:Mn:Co non déclaré)', isSvhc: false },
                {
                    // SVHC (liste candidate REACH) au-dessus du seuil de 0,1 % m/m
                    // → doit déclencher l'alerte « substance préoccupante » dans ton appli
                    name: '1,2-diméthoxyéthane',
                    casNumber: '110-71-4',
                    ceNumber: '203-794-9',
                    location: `Additif d'électrolyte`,
                    concentration: '0,12 % m/m',
                    isSvhc: true,
                },
            ],
            safeUseInfo: 'Fiche de sécurité en cours de validation. Ne pas ouvrir, percer ni écraser.',
        },

        documentation: {
            recycling: 'Procédure de recyclage en cours de rédaction ; à confier à un recycleur agréé',
        },

        performance: {
            // brouillon : seules la capacité et la tension sont renseignées
            functionalDescription: 'Batterie de traction NMC – architecture cellule-vers-pack, caractéristiques en cours de validation',
            nominalCapacity: { value: 82,  unit: 'kWh' },
            nominalVoltage:  { value: 357, unit: 'V' },
        },

        // Brouillon : la batterie n'est pas encore mise sur le marché,
        // donc aucune intervention n'a pu être déclarée.
        lifecycleEvents: [],
    },

    // ═══════════════════════════════════════════════════════════════════════
    // 4 à 20 — construits par la fabrique
    // ═══════════════════════════════════════════════════════════════════════
    ...configs.map((config, index) => makePassport(config, index)),
];