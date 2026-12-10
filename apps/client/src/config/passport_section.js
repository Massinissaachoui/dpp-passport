export const PASSPORT_SECTIONS = [
    { id: "identification", label: "Identification" },
    { id: "traceability",   label: "Traçabilité" },
    { id: "compliance",     label: "Conformité" },
    { id: "lifeCycle",      label: "Cycle de vie" },
    { id: "environment",    label: "Environnement" },
    { id: "substance",      label: "Substances" },
    { id: "documentation",  label: "Documentation" },
    { id: "performance",    label: "Performances" }
];

export const SOH_LEVELS = [
    { min: 80, style: "text-emerald-700" },
    { min: 65, style: "text-amber-700" },
    { min: 0,  style: "text-red-700" }
];



export const FIELD_KIND = Object.freeze({
    TEXT:    'text',     // chaîne
    NUMBER:  'number',   // nombre nu, unité donnée par `unit`
    PERCENT: 'percent',  // nombre nu exprimé en pourcentage
    MEASURE: 'measure',  // { value, unit }
    RANGE:   'range',    // { min, max, unit }
    BOOLEAN: 'boolean',  // true / false
    DATE:    'date',     // Date — <input type="date">, valeur AAAA-MM-JJ
    LINK:    'link',     // URL unique
    LINKS:   'links',    // tableau d'URL
    LIST:    'list',     // tableau de chaînes
    TABLE:   'table',    // tableau d'objets — rendu par un composant dédié
});

const { TEXT, NUMBER, PERCENT, MEASURE, RANGE, BOOLEAN, DATE, LINK, LINKS, LIST, TABLE } = FIELD_KIND;

export const PASSPORT_VIEW = [

    // ───────────────────────────────────────────────────────────────────────
    {
        id: 'identification',
        label: 'Identification',
        fields: [
            { key: 'upi',                 label: 'Identifiant unique du produit', kind: TEXT, required: true },
            { key: 'gtin',                label: 'Code article (GTIN-14)',        kind: TEXT, required: true },
            { key: 'operatorId',          label: "Identifiant de l'opérateur",    kind: TEXT, required: true },
            { key: 'responsibleOperator', label: 'Opérateur responsable',         kind: TEXT, required: true },
            { key: 'digitalInstructions', label: "Notice d'utilisation",          kind: LINK },
            { key: 'otherOperators',      label: 'Autres opérateurs intervenants', kind: LIST, span: 3 },
        ],
    },

    // ───────────────────────────────────────────────────────────────────────
    {
        id: 'performance',
        label: 'Performance',
        fields: [
            { key: 'nominalCapacity',        label: 'Capacité nominale',       kind: MEASURE },
            { key: 'nominalVoltage',         label: 'Tension nominale',        kind: MEASURE },
            { key: 'power',                  label: 'Puissance',               kind: MEASURE },
            { key: 'weight',                 label: 'Masse',                   kind: MEASURE },
            { key: 'volume',                 label: 'Volume',                  kind: MEASURE },
            { key: 'expectedLifetimeCycles', label: 'Durée de vie attendue',   kind: NUMBER, unit: 'cycles' },
            { key: 'endOfLifeThreshold',     label: 'Seuil de fin de vie',     kind: MEASURE },
            { key: 'temperatureRange',       label: 'Plage de température',    kind: RANGE },
            { key: 'roundTripEfficiency',    label: 'Rendement aller-retour',  kind: MEASURE },
            { key: 'internalResistance',     label: 'Résistance interne',      kind: MEASURE },
            { key: 'cRate',                  label: 'Régime de charge',        kind: TEXT },
            { key: 'functionalDescription',  label: 'Description fonctionnelle', kind: TEXT, span: 3 },
        ],
    },

    // ───────────────────────────────────────────────────────────────────────
    {
        id: 'compliance',
        label: 'Conformité',
        fields: [
            { key: 'responsibleOperator',   label: 'Responsable de la conformité', kind: TEXT,  span: 2, required: true },
            { key: 'euDeclarationDocument', label: 'Déclaration UE de conformité', kind: LINK,  required: true },
            { key: 'technicalDocs',         label: 'Documentation technique',      kind: LINKS, span: 3, required: true },
            {
                key: 'certificates', label: 'Certificats', kind: TABLE, span: 3, required: true,
                columns: [
                    { key: 'name',        label: 'Nom',        kind: TEXT, required: true },
                    { key: 'issuedBy',    label: 'Émetteur',   kind: TEXT },
                    { key: 'expiryDate',  label: 'Expiration', kind: DATE },
                    { key: 'documentUrl', label: 'Document',   kind: LINK },
                ],
            },
        ],
    },

    // ───────────────────────────────────────────────────────────────────────
    {
        id: 'substance',
        label: 'Substances',
        fields: [
            {
                key: 'chemicals', label: 'Substances présentes', kind: TABLE, span: 3, required: true,
                columns: [
                    { key: 'name',          label: 'Nom',           kind: TEXT,    required: true },
                    { key: 'casNumber',     label: 'N° CAS',        kind: TEXT,    required: true },
                    { key: 'ceNumber',      label: 'N° CE',         kind: TEXT,    required: true },
                    { key: 'location',      label: 'Localisation',  kind: TEXT,    required: true },
                    { key: 'concentration', label: 'Concentration', kind: TEXT,    required: true },
                    { key: 'isSvhc',        label: 'SVHC',          kind: BOOLEAN, required: true },
                ],
            },
            { key: 'safeUseInfo', label: 'Consignes de sécurité', kind: TEXT,  span: 3, required: true },
        ],
    },

    // ───────────────────────────────────────────────────────────────────────
    {
        id: 'environment',
        label: 'Environnement',
        fields: [
            { key: 'carbonFootprint',                 label: 'Empreinte carbone',          kind: MEASURE, required: true },
            { key: 'energyConsumption',               label: "Consommation d'énergie",     kind: MEASURE },
            { key: 'waterConsumption',                label: "Consommation d'eau",         kind: MEASURE },
            { key: 'materialFootprint.recycledContent', label: 'Contenu recyclé',          kind: PERCENT },
            { key: 'criticalMaterials',               label: 'Matières premières critiques', kind: LIST, span: 3, required: true },
            { key: 'environmentalFootprint',          label: 'Empreinte environnementale', kind: TEXT, span: 3 },
            { key: 'wasteProduction',                 label: 'Production de déchets',      kind: TEXT, span: 3 },
            { key: 'airWaterSoilEmissions',           label: 'Émissions air, eau et sol',  kind: TEXT, span: 3 },
            { key: 'microplastics',                   label: 'Microplastiques',            kind: TEXT },
            { key: 'lightweightDesign',               label: 'Conception allégée',         kind: TEXT, span: 2 },
        ],
    },

    // ───────────────────────────────────────────────────────────────────────
    {
        id: 'lifeCycle',
        label: 'Cycle de vie',
        fields: [
            { key: 'repairability',            label: 'Réparable',               kind: BOOLEAN },
            { key: 'upgradability.possible',   label: 'Mise à niveau possible',  kind: BOOLEAN },
            { key: 'recyclability.percentage', label: 'Taux de recyclabilité',   kind: PERCENT },
            { key: 'upgradability.note',       label: 'Nature de la mise à niveau', kind: TEXT, span: 3 },
            { key: 'durability',               label: 'Durabilité',              kind: TEXT, span: 3 },
            { key: 'reliability',              label: 'Fiabilité',               kind: TEXT, span: 3 },
            { key: 'maintenance',              label: 'Maintenance recommandée', kind: TEXT, span: 3 },
            { key: 'reusability',              label: 'Réemploi',                kind: TEXT, span: 3 },
            { key: 'refurbishment',            label: 'Reconditionnement',       kind: TEXT, span: 3 },
            { key: 'remanufacturing',          label: 'Remanufacturage',         kind: TEXT, span: 3 },
            { key: 'recyclability.materials',  label: 'Matériaux recyclables',   kind: LIST, span: 3 },
            { key: 'materialRecovery',         label: 'Matériaux récupérables',  kind: LIST, span: 3 },
        ],
    },

    // ───────────────────────────────────────────────────────────────────────
    {
        id: 'documentation',
        label: 'Documentation',
        fields: [
            { key: 'maintenance',        label: 'Guide de maintenance',     kind: LINK },
            { key: 'repair',             label: 'Guide de réparation',      kind: LINK },
            { key: 'spareParts',         label: 'Pièces détachées',         kind: LIST, span: 2 },
            { key: 'consumables',        label: 'Consommables',             kind: LIST },
            { key: 'partsCompatibility', label: 'Compatibilité des pièces', kind: TEXT, span: 3 },
            { key: 'disassembly',        label: 'Démontage',                kind: TEXT, span: 3 },
            { key: 'reuse',              label: 'Réemploi des modules',     kind: TEXT, span: 3 },
            { key: 'recycling',          label: 'Filière de recyclage',     kind: TEXT, span: 3, required: true },
        ],
    },

    // ───────────────────────────────────────────────────────────────────────
    {
        id: 'traceability',
        label: 'Traçabilité',
        fields: [
            { key: 'taric',          label: 'Code TARIC',                   kind: TEXT, required: true },
            { key: 'installationId', label: 'Identifiant du site de fabrication', kind: TEXT },
            { key: 'importerId',     label: "Identifiant de l'importateur", kind: TEXT },
            { key: 'eoriNumber',     label: 'Numéro EORI',                  kind: TEXT },
        ],
    },
];